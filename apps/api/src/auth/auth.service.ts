import { prisma } from '../prisma/prisma.service';
import {
  createSession,
  rotateSession,
  revokeSession,
} from '../sessions/session.service';
import type { LoginInput, RegisterInput } from './auth.schema';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const generateAccessToken = (userId: string) => {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error('JWT_ACCESS_SECRET is not configured');
  }

  return jwt.sign({ sub: userId }, secret, {
    expiresIn: '15m',
  });
};

export const addUser = async (input: RegisterInput) => {
  const isUserExists = await prisma.user.findUnique({
    where: {
      email: input.email,
    },
  });

  if (isUserExists) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return user;
};

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const token = generateAccessToken(user.id);
  const session = await createSession(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
    token,
    sessionId: session.id,
    refreshToken: session.refreshToken,
  };
};

export const refreshUser = async (refreshToken: string) => {
  const session = await rotateSession(refreshToken);

  if (!session) {
    throw new Error('INVALID_REFRESH_TOKEN');
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new Error('USER_NOT_FOUND');
  }

  return {
    user,
    token: generateAccessToken(user.id),
    sessionId: session.id,
    refreshToken: session.refreshToken,
  };
};

export const logoutUser = (refreshToken: string) =>
  revokeSession(refreshToken);
