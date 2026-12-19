import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { UserService } from './user-service.interface.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserRdo } from './rdo/user.rdo.js';
import { ConflictError, Controller, HttpMethod, NotImplementedError } from '../../libs/rest/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';
import { mapToResponse } from '../../helpers/index.js';

// Пока нет авторизации (модуль 8), маршрутам, которым нужен текущий пользователь, нечего вернуть
const AUTHORIZATION_REQUIRED_MESSAGE = 'This resource will be available after authorization is implemented';

@injectable()
export class UserController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
  ) {
    super(logger);

    this.addRoute({ path: '/', method: HttpMethod.Post, handler: this.register });
    this.addRoute({ path: '/:userId/avatar', method: HttpMethod.Post, handler: this.uploadAvatar });
    this.addRoute({ path: '/me/favorites', method: HttpMethod.Get, handler: this.getFavorites });
    this.addRoute({ path: '/me/favorites/:offerId', method: HttpMethod.Put, handler: this.addFavorite });
    this.addRoute({ path: '/me/favorites/:offerId', method: HttpMethod.Delete, handler: this.removeFavorite });
  }

  public async register(req: Request<unknown, unknown, CreateUserDto>, res: Response): Promise<void> {
    const existingUser = await this.userService.findByEmail(req.body.email);

    if (existingUser) {
      throw new ConflictError(`User with email «${req.body.email}» already exists`);
    }

    const user = await this.userService.create(req.body, this.config.get('SALT'));
    this.created(res, mapToResponse(UserRdo, user));
  }

  public async uploadAvatar(): Promise<void> {
    throw new NotImplementedError(AUTHORIZATION_REQUIRED_MESSAGE);
  }

  public async getFavorites(): Promise<void> {
    throw new NotImplementedError(AUTHORIZATION_REQUIRED_MESSAGE);
  }

  public async addFavorite(): Promise<void> {
    throw new NotImplementedError(AUTHORIZATION_REQUIRED_MESSAGE);
  }

  public async removeFavorite(): Promise<void> {
    throw new NotImplementedError(AUTHORIZATION_REQUIRED_MESSAGE);
  }
}
