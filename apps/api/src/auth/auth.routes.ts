import { Router } from 'express';
import { AppError } from '../app/app-error';
import { loginSchema, registerSchema } from './auth.schema';
import {
  addUser,
  loginUser,
  logoutUser,
  refreshUser,
} from './auth.service';

const router = Router();
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const getRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/api/auth',
});

router.post('/register', async (req, res, next) => {
  // 1. Validate the incoming request
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: result.error,
    });
  }

  try {
    // 2. Create the user
    const user = await addUser(result.data);

    return res.status(201).json({
      message: 'Account created successfully',
      user,
    });
  } catch (error) {
    // Handle duplicate email detected by our service
    if (error instanceof Error && error.message === 'User already exists') {
      return next(
        new AppError('An account with this email already exists', 409),
      );
    }
    // 3. Handle duplicate email
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      return next(
        new AppError('An account with this email already exists', 409),
      );
    }

    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  // 1. Validate login input
  const validateResult = loginSchema.safeParse(req.body);

  if (!validateResult.success) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: validateResult.error.flatten().fieldErrors,
    });
  }

  try {
    // 2. Authenticate user and generate JWT
    const { refreshToken, user, token } = await loginUser(validateResult.data);
    res.cookie('refreshToken', refreshToken, {
      ...getRefreshCookieOptions(),
      maxAge: REFRESH_COOKIE_MAX_AGE,
    });

    return res.status(200).json({
      message: 'Login successful',
      user,
      token,
    });
  } catch (error) {
    // 3. Invalid email or password
    if (error instanceof Error && error.message === 'INVALID_CREDENTIALS') {
      return next(new AppError('Invalid email or password', 401));
    }

    return next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  const refreshToken = req.cookies?.refreshToken;

  if (typeof refreshToken !== 'string') {
    return next(new AppError('Invalid or expired refresh token', 401));
  }

  try {
    const result = await refreshUser(refreshToken);

    res.cookie('refreshToken', result.refreshToken, {
      ...getRefreshCookieOptions(),
      maxAge: REFRESH_COOKIE_MAX_AGE,
    });

    return res.status(200).json({
      message: 'Token refreshed successfully',
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === 'INVALID_REFRESH_TOKEN' ||
        error.message === 'USER_NOT_FOUND')
    ) {
      res.clearCookie('refreshToken', getRefreshCookieOptions());

      return next(new AppError('Invalid or expired refresh token', 401));
    }

    return next(error);
  }
});

router.post('/logout', async (req, res, next) => {
  const refreshToken = req.cookies?.refreshToken;

  try {
    if (typeof refreshToken === 'string') {
      await logoutUser(refreshToken);
    }

    res.clearCookie('refreshToken', getRefreshCookieOptions());

    return res.status(200).json({
      message: 'Logged out successfully',
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
