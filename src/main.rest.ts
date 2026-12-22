import 'reflect-metadata';
import { Container } from 'inversify';
import { createRestApplicationContainer, RestApplication } from './rest/index.js';
import { createUserContainer } from './shared/modules/user/index.js';
import { createOfferContainer } from './shared/modules/offer/index.js';
import { createCommentContainer } from './shared/modules/comment/index.js';
import { createAuthContainer } from './shared/modules/auth/index.js';
import { Logger } from './shared/libs/logger/index.js';
import { Component } from './shared/types/index.js';

async function bootstrap(): Promise<void> {
  const container = new Container();
  container.load(
    createRestApplicationContainer(),
    createUserContainer(),
    createOfferContainer(),
    createCommentContainer(),
    createAuthContainer(),
  );

  const logger = container.get<Logger>(Component.Logger);

  try {
    const application = container.get<RestApplication>(Component.RestApplication);
    await application.init();
  } catch (error: unknown) {
    logger.error('Application failed to start', error instanceof Error ? error : new Error(String(error)));
    process.exitCode = 1;
  }
}

await bootstrap();
