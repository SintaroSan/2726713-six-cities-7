import { Request } from 'express';
import { Middleware } from './middleware.interface.js';
import { requireCurrentUserId } from '../current-user.js';

export class RequireCurrentUserMiddleware implements Middleware {
  public execute(req: Request): void {
    requireCurrentUserId(req);
  }
}
