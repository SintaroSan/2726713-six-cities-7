import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { UserService } from './user-service.interface.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserRdo } from './rdo/user.rdo.js';
import {
  ConflictError,
  Controller,
  ForbiddenError,
  getCurrentUserId,
  HttpMethod,
  NotImplementedError,
  ValidateDtoMiddleware,
  ValidateObjectIdMiddleware,
} from '../../libs/rest/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';
import { mapToResponse } from '../../helpers/index.js';

@injectable()
export class UserController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
  ) {
    super(logger);

    this.addRoute({
      path: '/',
      method: HttpMethod.Post,
      handler: this.create,
      middlewares: [new ValidateDtoMiddleware(CreateUserDto)],
    });
    this.addRoute({
      path: '/:userId/avatar',
      method: HttpMethod.Post,
      handler: this.uploadAvatar,
      middlewares: [new ValidateObjectIdMiddleware('userId')],
    });
  }

  // Регистрация: только для анонимных клиентов (ТЗ 5.8.3), email уникален (ТЗ 5.8.4)
  public async create(req: Request<unknown, unknown, CreateUserDto>, res: Response): Promise<void> {
    if (getCurrentUserId(req)) {
      throw new ForbiddenError('Only anonymous clients can register');
    }

    const existingUser = await this.userService.findByEmail(req.body.email);

    if (existingUser) {
      throw new ConflictError(`User with email «${req.body.email}» already exists`);
    }

    const user = await this.userService.create(req.body, this.config.get('SALT'));
    this.created(res, mapToResponse(UserRdo, user));
  }

  // Загрузка файлов — в отдельном задании
  public async uploadAvatar(): Promise<void> {
    throw new NotImplementedError('Avatar upload is not implemented yet');
  }
}
