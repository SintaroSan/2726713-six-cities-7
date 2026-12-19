import { City, Good, Location, OfferType } from '../../../types/index.js';

// Данные для создания предложения.
// Вместо объекта автора — его id. commentsCount и isFavorite не передаются:
// счётчик ведёт сервер, избранное своё у каждого пользователя.
// postDate и rating передаёт только импорт моковых данных; новое предложение получает
// текущую дату и рейтинг 0. Пока нет авторизации, authorId приходит в теле запроса
export class CreateOfferDto {
  public title!: string;
  public description!: string;
  public postDate?: Date;
  public city!: City;
  public previewImage!: string;
  public images!: string[];
  public isPremium!: boolean;
  public rating?: number;
  public type!: OfferType;
  public bedrooms!: number;
  public maxAdults!: number;
  public price!: number;
  public goods!: Good[];
  public authorId!: string;
  public location!: Location;
}
