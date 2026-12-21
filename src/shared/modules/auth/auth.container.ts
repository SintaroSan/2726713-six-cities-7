import { ContainerModule } from 'inversify';
import { AuthService } from './auth-service.interface.js';
import { DefaultAuthService } from './default-auth.service.js';
import { AuthController } from './auth.controller.js';
import { HttpController } from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';

export function createAuthContainer(): ContainerModule {
  return new ContainerModule((bind) => {
    bind<AuthService>(Component.AuthService).to(DefaultAuthService).inSingletonScope();
    bind<HttpController>(Component.AuthController).to(AuthController).inSingletonScope();
  });
}
