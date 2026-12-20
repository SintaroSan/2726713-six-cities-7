import { injectable } from 'inversify';
import { pino } from 'pino';
import type { Logger as PinoInstance } from 'pino';
import { Logger } from './logger.interface.js';

@injectable()
export class PinoLogger implements Logger {
  private readonly logger: PinoInstance;

  constructor() {
    this.logger = pino();
  }

  public info(message: string, ...details: unknown[]): void {
    this.logger.info(message, ...details);
  }

  public warn(message: string, ...details: unknown[]): void {
    this.logger.warn(message, ...details);
  }

  public error(message: string, error: Error, ...details: unknown[]): void {
    this.logger.error(error, message, ...details);
  }

  public debug(message: string, ...details: unknown[]): void {
    this.logger.debug(message, ...details);
  }
}
