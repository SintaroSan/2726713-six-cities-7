import { injectable } from 'inversify';
import { pino } from 'pino';
import type { Logger as PinoInstance } from 'pino';
import { Logger } from './logger.interface.js';

const LOG_FILE_PATH = 'logs/rest.log';

@injectable()
export class PinoLogger implements Logger {
  private readonly logger: PinoInstance;

  constructor() {
    const fileDestination = pino.destination({ dest: LOG_FILE_PATH, mkdir: true });
    this.logger = pino({}, pino.multistream([{ stream: process.stdout }, { stream: fileDestination }]));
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
