import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  _: Request,
  res: Response,
  __: NextFunction
) => {
  res.status(500).json({ message: err.message || 'Server Error' });
};
