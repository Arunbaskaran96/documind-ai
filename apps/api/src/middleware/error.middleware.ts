import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../app/app-error';

export const errorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  console.error(
    'Unhandled API error:',
    err instanceof Error ? err.name : 'Unknown error',
  );

  return res.status(500).json({
    message: 'Internal server error',
  });
};
