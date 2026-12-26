import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: number | string; // Projenizdeki userId tipine göre güncelleyin
    }
  }
}