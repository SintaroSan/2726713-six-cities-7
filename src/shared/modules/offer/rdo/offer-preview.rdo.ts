import { Expose, Transform } from 'class-transformer';
import { LocationRdo } from './location.rdo.js';
import { City, OfferType } from '../../../types/index.js';
import { CITY_LOCATIONS } from '../../../const/index.js';

// Рейтинг в базе хранится без округления; клиенту — один знак после запятой (ТЗ 3.2.1)
const RATING_ROUNDING_FACTOR = 10;

export type CityRdo = {
  name: City;
  location: LocationRdo;
};

// Краткая форма предложения для списков (ТЗ 5.4.6)
export class OfferPreviewRdo {
  @Expose()
  public id!: string;

  @Expose()
  public title!: string;

  @Expose()
  public type!: OfferType;

  @Expose()
  public price!: number;

  // Флаг свой у каждого пользователя. Пока нет авторизации — всегда false
  @Expose()
  @Transform(({ value }) => value ?? false)
  public isFavorite!: boolean;

  @Expose()
  public isPremium!: boolean;

  @Expose()
  public postDate!: Date;

  // В базе — название города, в ответе — название и координаты
  @Expose()
  @Transform(({ value }: { value: City }) => ({ name: value, location: CITY_LOCATIONS[value] }))
  public city!: CityRdo;

  @Expose()
  public previewImage!: string;

  @Expose()
  @Transform(({ value }: { value: number }) => Math.round(value * RATING_ROUNDING_FACTOR) / RATING_ROUNDING_FACTOR)
  public rating!: number;

  @Expose()
  public commentsCount!: number;
}
