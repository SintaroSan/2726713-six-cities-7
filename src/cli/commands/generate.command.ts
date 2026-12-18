import axios from 'axios';
import chalk from 'chalk';
import { Command } from './command.interface.js';
import { MockServerData } from '../../shared/types/index.js';
import { TSVOfferGenerator } from '../../shared/libs/offer-generator/index.js';
import { TSVFileWriter } from '../../shared/libs/file-writer/index.js';
import { getErrorMessage } from '../../shared/helpers/index.js';

export class GenerateCommand implements Command {
  public getName(): string {
    return '--generate';
  }

  // Запрашиваем заготовки с JSON-сервера
  private async load(url: string): Promise<MockServerData> {
    try {
      const { data } = await axios.get<MockServerData>(url);
      return data;
    } catch {
      throw new Error(`Can't load data from ${url}`);
    }
  }

  // Генерируем offerCount строк и пишем их в файл потоком
  private async write(filepath: string, offerCount: number, mockData: MockServerData): Promise<void> {
    const offerGenerator = new TSVOfferGenerator(mockData);
    const fileWriter = new TSVFileWriter(filepath);

    for (let i = 0; i < offerCount; i++) {
      await fileWriter.write(offerGenerator.generate());
    }

    await fileWriter.end();
  }

  public async execute(...parameters: string[]): Promise<void> {
    const [count, filepath, url] = parameters;
    const offerCount = Number.parseInt(count, 10);

    if (!Number.isInteger(offerCount) || offerCount <= 0 || !filepath || !url) {
      console.error(chalk.red('Использование: --generate <n> <filepath> <url>, где n — целое число больше 0'));
      return;
    }

    try {
      const mockData = await this.load(url);
      await this.write(filepath, offerCount, mockData);
      console.info(chalk.green(`Файл ${filepath} создан, предложений: ${offerCount}`));
    } catch (error: unknown) {
      console.error(chalk.red('Не удалось сгенерировать данные'));
      console.error(chalk.red(`Details: ${getErrorMessage(error)}`));
    }
  }
}
