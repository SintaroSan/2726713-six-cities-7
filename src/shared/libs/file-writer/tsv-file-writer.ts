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

    const canWriteMore = this.stream.write(`${row}\n`);

    if (!canWriteMore) {
      await once(this.stream, 'drain');
    }
  }

  public async end(): Promise<void> {
    this.throwIfFailed();
    this.stream.end();
    await once(this.stream, 'finish');
  }
}
