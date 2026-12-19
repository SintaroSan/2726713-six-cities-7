import chalk from 'chalk';
import { injectable } from 'inversify';
import { Logger } from './logger.interface.js';
import { getErrorMessage } from '../../helpers/index.js';

// Логгер для CLI: обычный вывод в консоль, без JSON
@injectable()
export class ConsoleLogger implements Logger {
  public info(message: string, ...details: unknown[]): void {
    console.info(message, ...details);
  }

  public warn(message: string, ...details: unknown[]): void {
    console.warn(chalk.yellow(message), ...details);
  }

  public error(message: string, error: Error, ...details: unknown[]): void {
    console.error(chalk.red(message), ...details);
    console.error(chalk.red(`Error message: ${getErrorMessage(error)}`));
  }

  public debug(message: string, ...details: unknown[]): void {
    console.debug(chalk.gray(message), ...details);
  }
}
