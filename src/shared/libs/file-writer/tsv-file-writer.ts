import { createWriteStream, WriteStream } from 'node:fs';
import { once } from 'node:events';
import { FileWriter } from './file-writer.interface.js';

export class TSVFileWriter implements FileWriter {
  private stream: WriteStream;
  private streamError: Error | null = null;

  constructor(filename: string) {
    this.stream = createWriteStream(filename, {
      flags: 'w',
      encoding: 'utf-8',
      autoClose: true,
    });

    // Ошибка открытия файла (например, нет такой папки) приходит асинхронно.
    // Запоминаем её, чтобы выбросить из write/end, а не уронить процесс.
    this.stream.on('error', (error) => {
      this.streamError = error;
    });
  }

  private throwIfFailed(): void {
    if (this.streamError) {
      throw this.streamError;
    }
  }

  public async write(row: string): Promise<void> {
    this.throwIfFailed();

    // write() возвращает false, когда внутренний буфер заполнен.
    // Тогда ждём событие 'drain' — буфер сброшен на диск, можно писать дальше.
    // Так память не растёт, сколько бы строк мы ни генерировали.
    const canWriteMore = this.stream.write(`${row}\n`);

    if (!canWriteMore) {
      await once(this.stream, 'drain');
    }
  }

  // Дописывает остаток буфера и закрывает файл
  public async end(): Promise<void> {
    this.throwIfFailed();
    this.stream.end();
    await once(this.stream, 'finish');
  }
}
