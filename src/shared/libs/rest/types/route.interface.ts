import { NextFunction, Request, Response } from 'express';
import { HttpMethod } from './http-method.enum.js';
import { Middleware } from '../middleware/middleware.interface.js';

// Описание одного маршрута контроллера.
// handler объявлен методом: так в него можно передать обработчик с уточнённым типом запроса
// (параметры пути, тело по DTO), например Request<{ offerId: string }, unknown, UpdateOfferDto>
export interface Route {
  path: string;
  method: HttpMethod;
  handler(req: Request, res: Response, next: NextFunction): void | Promise<void>;
  // Выполняются по порядку перед handler. Может не быть ни одного
  middlewares?: Middleware[];
}
