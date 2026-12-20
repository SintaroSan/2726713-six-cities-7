import { createReadStream } from 'node:fs';
import { EventEmitter } from 'node:events';
import { FileReader } from './file-reader.interface.js';
import { City, Good, Offer, OfferType, User, UserType } from '../../types/index.js';

const COLUMNS_COUNT = 20;

const CHUNK_SIZE = 16 * 1024;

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
      commentsCount: 0,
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
      avatarPath: avatarPath || undefined,
      type: type as UserType,
    };
  }

  public async read(): Promise<void> {
    const readStream = createReadStream(this.filename, {
      highWaterMark: CHUNK_SIZE,
      encoding: 'utf-8',
    });

    let remainingData = '';
    let lineNumber = 0;
    let importedRowCount = 0;

    const processRow = async (row: string): Promise<void> => {
      lineNumber++;

      if (row.trim().length === 0) {
        return;
      }

      const offer = this.parseLineToOffer(row, lineNumber);

      await new Promise<void>((resolve, reject) => {
        if (!this.emit('line', offer, resolve, reject)) {
          resolve();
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

    await processRow(remainingData);

    this.emit('end', importedRowCount);
  }
}
