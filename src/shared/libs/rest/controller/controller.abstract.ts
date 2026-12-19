import { Response, Router } from 'express';
import asyncHandler from 'express-async-handler';
import { StatusCodes } from 'http-status-codes';
import { injectable } from 'inversify';
import { HttpController } from './http-controller.interface.js';
import { Route } from '../types/route.interface.js';
import { Logger } from '../../logger/index.js';

// Основа для контроллеров всех ресурсов: регистрация маршрутов и типовые ответы
@injectable()
export abstract class Controller implements HttpController {
  public readonly router: Router = Router();

  constructor(
    protected readonly logger: Logger
  ) {}

  // asyncHandler передаёт ошибку из async-обработчика в next(), то есть в фильтр исключений
  protected addRoute(route: Route): void {
    this.router[route.method](route.path, asyncHandler(route.handler.bind(this)));
    this.logger.info(`${this.constructor.name}: route registered ${route.method.toUpperCase()} ${route.path}`);
  }

  protected send<T>(res: Response, statusCode: StatusCodes, data: T): void {
    res.status(statusCode).json(data);
  }

  protected ok<T>(res: Response, data: T): void {
    this.send(res, StatusCodes.OK, data);
  }

  protected created<T>(res: Response, data: T): void {
    this.send(res, StatusCodes.CREATED, data);
  }

  // 204 — ответ без тела
  protected noContent(res: Response): void {
    res.status(StatusCodes.NO_CONTENT).end();
  }
}
