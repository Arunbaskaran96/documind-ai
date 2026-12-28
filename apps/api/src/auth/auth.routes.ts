import { Router } from 'express';
import { loginSchema, registerSchema } from './auth.schema';
import { addUser, loginUser } from './auth.service';

const router = Router();

router.post('/register', async (req, res) => {
  console.log(req.body);
  // 1. Validate the incoming request
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    console.log(result);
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
      return res.status(409).json({
        message: 'An account with this email already exists',
      });
    }
    // 3. Handle duplicate email
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      return res.status(409).json({
        message: 'An account with this email already exists',
      });
    }

    // 4. Handle unexpected errors
    console.error('Registration failed:', error);

    return res.status(500).json({
      message: 'Unable to create account',
    });
  }
});

router.post('/login', async (req, res) => {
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
    const result = await loginUser(validateResult.data);

    return res.status(200).json({
      message: 'Login successful',
      ...result,
    });
  } catch (error) {
    // 3. Invalid email or password
    if (error instanceof Error && error.message === 'INVALID_CREDENTIALS') {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    if (error instanceof Error && error.message === 'User is not found') {
      return res.status(401).json({
        message: 'User is not found',
      });
    }

    console.error('Login failed:', error);

    return res.status(500).json({
      message: 'Unable to log in',
    });
  }
});

export default router;
