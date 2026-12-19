import { injectable } from 'inversify';
import { pino } from 'pino';
import type { Logger as PinoInstance } from 'pino';
import { Logger } from './logger.interface.js';

// Обёртка над pino. Остальной код зависит только от интерфейса Logger,
// поэтому библиотеку логирования можно заменить, не трогая другие модули.
@injectable()
export class PinoLogger implements Logger {
  private readonly logger: PinoInstance;

  constructor() {
    // Пока пишем логи в stdout в формате JSON. Красивый вывод даёт pino-pretty (сценарий start:dev)
    this.logger = pino();
  }

  public info(message: string, ...args: unknown[]): void {
    this.logger.info(message, ...args);
  }

  public warn(message: string, ...args: unknown[]): void {
    this.logger.warn(message, ...args);
  }

  public error(message: string, error: Error, ...args: unknown[]): void {
    // Первым аргументом pino принимает объект: так в лог попадут стек и тип ошибки
    this.logger.error(error, message, ...args);
  }

  public debug(message: string, ...args: unknown[]): void {
    this.logger.debug(message, ...args);
  }
}
