import { config } from 'dotenv';
import { inject, injectable } from 'inversify';
import { Config } from './config.interface.js';
import { configRestSchema, RestSchema } from './rest.schema.js';
import { Logger } from '../logger/index.js';
import { Component } from '../../types/index.js';

@injectable()
export class RestConfig implements Config<RestSchema> {
  private readonly config: RestSchema;

  constructor(
    @inject(Component.Logger) private readonly logger: Logger
  ) {
    // dotenv читает .env и кладёт переменные в process.env (уже заданные не перезаписывает)
    const parsedOutput = config({ quiet: true });

    if (parsedOutput.error) {
      this.logger.warn('.env file not found, only environment variables will be used');
    } else {
      this.logger.info('.env file found and successfully parsed');
    }

    // Схема создана при импорте модуля, ещё до dotenv.
    // load() заново считывает process.env, validate() проверяет формат и обязательность.
    configRestSchema.load({});
    configRestSchema.validate({ allowed: 'strict', output: (message) => this.logger.info(message) });

    this.config = configRestSchema.getProperties();
  }

  public get<K extends keyof RestSchema>(key: K): RestSchema[K] {
    return this.config[key];
  }
}
