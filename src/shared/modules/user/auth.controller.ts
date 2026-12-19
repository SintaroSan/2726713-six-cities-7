import { Request } from 'express';
import { inject, injectable } from 'inversify';
import { UserService } from './user-service.interface.js';
import { LoginUserDto } from './dto/login-user.dto.js';
import { Controller, HttpMethod, NotImplementedError, UnauthorizedError } from '../../libs/rest/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';

// Вход и проверка состояния (ТЗ 5.9, 5.11). Токены появятся вместе с авторизацией (модуль 8)
@injectable()
export class AuthController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
  ) {
    super(logger);

    this.addRoute({ path: '/login', method: HttpMethod.Post, handler: this.login });
    this.addRoute({ path: '/me', method: HttpMethod.Get, handler: this.getCurrentUser });
  }

  // Email и пароль уже проверяются; выдача токена — в модуле авторизации
  public async login(req: Request<unknown, unknown, LoginUserDto>): Promise<void> {
    const user = await this.userService.verifyPassword(req.body.email, req.body.password, this.config.get('SALT'));

    if (!user) {
      throw new UnauthorizedError('Incorrect email or password');
    }

    throw new NotImplementedError('Token issuing will be available after authorization is implemented');
  }

  public async getCurrentUser(): Promise<void> {
    throw new NotImplementedError('Checking the current user will be available after authorization is implemented');
  }
}
