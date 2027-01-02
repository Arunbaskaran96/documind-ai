import type { JwtPayload } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
    }
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
