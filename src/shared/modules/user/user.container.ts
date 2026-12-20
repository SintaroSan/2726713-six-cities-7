import { types } from '@typegoose/typegoose';
import { ContainerModule } from 'inversify';
import { UserService } from './user-service.interface.js';
import { DefaultUserService } from './default-user.service.js';
import { UserEntity, UserModel } from './user.entity.js';
import { UserController } from './user.controller.js';
import { AuthController } from './auth.controller.js';
import { FavoriteController } from './favorite.controller.js';
import { HttpController } from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';

export function createUserContainer(): ContainerModule {
  return new ContainerModule((bind) => {
    bind<UserService>(Component.UserService).to(DefaultUserService).inSingletonScope();
    // Модель — уже готовый объект, поэтому toConstantValue, а не to(класс)
    bind<types.ModelType<UserEntity>>(Component.UserModel).toConstantValue(UserModel);
    bind<HttpController>(Component.UserController).to(UserController).inSingletonScope();
    bind<HttpController>(Component.AuthController).to(AuthController).inSingletonScope();
    bind<HttpController>(Component.FavoriteController).to(FavoriteController).inSingletonScope();
  });
}
