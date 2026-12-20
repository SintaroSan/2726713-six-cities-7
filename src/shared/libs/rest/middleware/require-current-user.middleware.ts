import { Request } from 'express';
import { Middleware } from './middleware.interface.js';
import { requireCurrentUserId } from '../current-user.js';

// Ставится первой на маршруты, доступные только пользователю: 401 раньше остальных проверок
export class RequireCurrentUserMiddleware implements Middleware {
  public execute(req: Request): void {
    requireCurrentUserId(req);
  }
}
