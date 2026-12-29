import {
  generateRefreshToken,
  hashRefreshToken,
} from '../auth/refresh-token.util';
import { prisma } from '../prisma/prisma.service';

const SESSION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

export const createSession = async (userId: string) => {
  const refreshToken = generateRefreshToken();
  const refreshTokenHash = hashRefreshToken(refreshToken);
  const expiresAt = new Date(Date.now() + SESSION_LIFETIME_MS);

  const session = await prisma.session.create({
    data: {
      userId,
      refreshTokenHash,
      expiresAt,
    },
    select: {
      id: true,
    },
  });

  return {
    id: session.id,
    refreshToken,
  };
};

export const rotateSession = async (refreshToken: string) => {
  const oldTokenHash = hashRefreshToken(refreshToken);

  const newRefreshToken = generateRefreshToken();
  const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_LIFETIME_MS);

  return prisma.$transaction(async (tx) => {
    const oldSession = await tx.session.findUnique({
      where: {
        refreshTokenHash: oldTokenHash,
      },
      select: {
        id: true,
        userId: true,
        expiresAt: true,
        revokedAt: true,
      },
    });

    if (!oldSession || oldSession.revokedAt || oldSession.expiresAt <= now) {
      return null;
    }

    const result = await tx.session.updateMany({
      where: {
        id: oldSession.id,
        revokedAt: null,
        expiresAt: {
          gt: now,
        },
      },
      data: {
        revokedAt: now,
      },
    });

    if (result.count !== 1) {
      return null;
    }

    const newSession = await tx.session.create({
      data: {
        userId: oldSession.userId,
        refreshTokenHash: newRefreshTokenHash,
        expiresAt,
      },
      select: {
        id: true,
      },
    });

    return {
      id: newSession.id,
      userId: oldSession.userId,
      refreshToken: newRefreshToken,
    };
  });
};

export const revokeSession = async (refreshToken: string): Promise<boolean> => {
  const refreshTokenHash = hashRefreshToken(refreshToken);
  const result = await prisma.session.updateMany({
    where: {
      refreshTokenHash,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return result.count === 1;
};
