import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../app/app-error';
import multer from 'multer';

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

  if (err instanceof multer.MulterError) {
    console.error('Multer error code:', err.code);

    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        message: 'File size exceeds the 10 MB limit.',
      });
    }

    return res.status(400).json({
      message: 'Invalid file upload.',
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
