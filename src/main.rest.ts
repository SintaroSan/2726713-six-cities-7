// reflect-metadata подключается первым: декораторы inversify используют Reflect API
import 'reflect-metadata';
import { createRestApplicationContainer, RestApplication } from './rest/index.js';
import { Logger } from './shared/libs/logger/index.js';
import { Component } from './shared/types/index.js';

async function bootstrap() {
  const container = createRestApplicationContainer();
  const logger = container.get<Logger>(Component.Logger);

  try {
    const application = container.get<RestApplication>(Component.RestApplication);
    await application.init();
  } catch (error: unknown) {
    // Например, не задана обязательная переменная окружения (ТЗ 4.4.1)
    logger.error('Application failed to start', error instanceof Error ? error : new Error(String(error)));
    process.exitCode = 1;
  }
}

bootstrap();
