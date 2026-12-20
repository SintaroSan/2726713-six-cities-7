import { Request, Response } from 'express';

export interface Middleware {
  execute(req: Request, res: Response): void | Promise<void>;
}
