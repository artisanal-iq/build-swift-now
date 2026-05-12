import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wrap an async Express route handler so that rejected promises are
 * forwarded to the Express error handler middleware via next().
 *
 * Express 4 does not catch promise rejections from async handlers.
 * Without this wrapper, unhandled rejections crash the process.
 */
export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<void>): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
