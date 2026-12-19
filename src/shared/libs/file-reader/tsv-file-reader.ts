import { createReadStream } from 'node:fs';
import { EventEmitter } from 'node:events';
import { FileReader } from './file-reader.interface.js';
import { City, Good, Offer, OfferType, User, UserType } from '../../types/index.js';

// Сколько колонок в одной строке TSV (порядок — в parseLineToOffer)
const COLUMNS_COUNT = 20;

// Размер куска, который поток читает с диска за раз: 16 КБ
const CHUNK_SIZE = 16 * 1024;

// Читает TSV по кускам и сообщает о каждой строке событиями:
//   'line' — разобрана очередная строка. Аргументы: объект Offer, resolve, reject.
//            Обработчик вызывает resolve(), когда закончил (например, сохранил в базу),
//            или reject(error) при ошибке. Пока обработчик не закончил, чтение стоит на паузе.
//   'end'  — файл прочитан (передаётся количество строк)
// В памяти одновременно лежит только текущий кусок, поэтому размер файла не важен.
export class TSVFileReader extends EventEmitter implements FileReader {
  constructor(
    private readonly filename: string
  ) {
    super();
  }

  private parseLineToOffer(line: string, lineNumber: number): Offer {
    const columns = line.replace(/\r$/, '').split('\t');

    if (columns.length !== COLUMNS_COUNT) {
      throw new Error(`Line ${lineNumber}: expected ${COLUMNS_COUNT} columns, got ${columns.length}`);
    }

    const [
      title,
      description,
      postDate,
      city,
      previewImage,
      images,
      isPremium,
      isFavorite,
      rating,
      type,
      bedrooms,
      maxAdults,
      price,
      goods,
      authorName,
      authorEmail,
      authorAvatar,
      authorType,
      latitude,
      longitude,
    ] = columns;

    return {
      title,
      description,
      postDate: new Date(postDate),
      city: city as City,
      previewImage,
      images: this.parseList(images),
      isPremium: this.parseBoolean(isPremium),
      isFavorite: this.parseBoolean(isFavorite),
      rating: Number.parseFloat(rating),
      type: type as OfferType,
      bedrooms: Number.parseInt(bedrooms, 10),
      maxAdults: Number.parseInt(maxAdults, 10),
      price: Number.parseInt(price, 10),
      goods: this.parseList(goods) as Good[],
      author: this.parseUser(authorName, authorEmail, authorAvatar, authorType),
      commentsCount: 0, // в TSV комментариев нет, позже это поле будет считаться по базе
      location: {
        latitude: Number.parseFloat(latitude),
        longitude: Number.parseFloat(longitude),
      },
    };
  }

  private parseList(value: string): string[] {
    return value
      .split(';')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  private parseBoolean(value: string): boolean {
    return value.trim().toLowerCase() === 'true';
  }

  private parseUser(name: string, email: string, avatarPath: string, type: string): User {
    return {
      name,
      email,
      avatarPath: avatarPath || undefined, // аватар необязательный
      type: type as UserType,
    };
  }

  public async read(): Promise<void> {
    // encoding: 'utf-8' — поток сам склеит русскую букву, если её байты попали в разные куски
    const readStream = createReadStream(this.filename, {
      highWaterMark: CHUNK_SIZE,
      encoding: 'utf-8',
    });

    let remainingData = ''; // хвост куска: начало строки, конец которой придёт в следующем куске
    let lineNumber = 0;
    let importedRowCount = 0;

    const processRow = async (row: string): Promise<void> => {
      lineNumber++;

      if (row.trim().length === 0) {
        return;
      }

      const offer = this.parseLineToOffer(row, lineNumber);

      // Ждём, пока подписчик обработает строку: так база не захлебнётся,
      // а в памяти не накопятся миллионы ещё не сохранённых предложений
      await new Promise<void>((resolve, reject) => {
        if (!this.emit('line', offer, resolve, reject)) {
          resolve(); // на событие никто не подписан — ждать некого
        }
      });

      importedRowCount++;
    };

    for await (const chunk of readStream) {
      remainingData += chunk;
      let nextLinePosition = remainingData.indexOf('\n');

      while (nextLinePosition >= 0) {
        await processRow(remainingData.slice(0, nextLinePosition));
        remainingData = remainingData.slice(nextLinePosition + 1);
        nextLinePosition = remainingData.indexOf('\n');
      }
    }

    // Последняя строка, если в конце файла нет перевода строки
    await processRow(remainingData);

    this.emit('end', importedRowCount);
  }
}
