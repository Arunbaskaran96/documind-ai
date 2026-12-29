import { createHash, randomBytes } from 'node:crypto';

export const generateRefreshToken = (): string =>
  randomBytes(64).toString('hex');

export const hashRefreshToken = (token: string): string =>
  createHash('sha256').update(token).digest('hex');
