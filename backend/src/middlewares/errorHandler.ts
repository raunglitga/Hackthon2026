import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // Redact sensitive fields before logging
  const redact = (obj: any) => {
    if (!obj || typeof obj !== 'object') return obj;
    const redactedKeys = new Set(['password', 'token', 'refreshToken', 'authorization', 'secret', 'apiKey']);
    const out: any = Array.isArray(obj) ? [] : {};
    for (const key of Object.keys(obj)) {
      if (redactedKeys.has(key.toLowerCase())) {
        out[key] = '[REDACTED]';
      } else if (obj[key] && typeof obj[key] === 'object') {
        out[key] = redact(obj[key]);
      } else {
        out[key] = obj[key];
      }
    }
    return out;
  };

  logger.error(`Error: ${message}`, {
    statusCode,
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('user-agent'),
    body: redact(req.body),
    query: redact(req.query),
    params: redact(req.params),
    timestamp: new Date().toISOString()
  });

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
