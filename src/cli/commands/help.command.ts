import chalk from 'chalk';
import { Command } from './command.interface.js';

export class HelpCommand implements Command {
  public getName(): string {
    return '--help';
  }

  public execute(): void {
    console.info(`
${chalk.bold.green('Программа для подготовки данных для REST API сервера.')}

${chalk.yellow('Пример:')} ${chalk.cyan('cli.js --<command> [--arguments]')}

${chalk.yellow('Команды:')}

  ${chalk.cyan('--version')}                     ${chalk.gray('# выводит номер версии')}
  ${chalk.cyan('--help')}                        ${chalk.gray('# печатает этот текст')}
  ${chalk.cyan('--import <path>')}               ${chalk.gray('# импортирует данные из TSV в MongoDB (подключение — из .env)')}
  ${chalk.cyan('--generate <n> <path> <url>')}   ${chalk.gray('# генерирует произвольное количество тестовых данных')}
`);
  }
}
