import { readFileSync } from 'node:fs';
import { FileReader } from './file-reader.interface.js';
import { City, Good, Offer, OfferType, User, UserType } from '../../types/index.js';

// Сколько колонок в одной строке TSV (порядок — в parseLineToOffer)
const COLUMNS_COUNT = 20;

export class TSVFileReader implements FileReader {
  private rawData = '';

  constructor(
    private readonly filename: string
  ) {}

  private validateRawData(): void {
    if (!this.rawData) {
      throw new Error('File was not read');
    }
  }

  private parseRawDataToOffers(): Offer[] {
    return this.rawData
      .split('\n')
      .filter((row) => row.trim().length > 0)
      .map((line, index) => this.parseLineToOffer(line, index + 1));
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

  public read(): void {
    this.rawData = readFileSync(this.filename, { encoding: 'utf-8' });
  }

  public toArray(): Offer[] {
    this.validateRawData();
    return this.parseRawDataToOffers();
  }
}
