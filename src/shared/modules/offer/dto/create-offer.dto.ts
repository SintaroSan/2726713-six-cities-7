import { City, Good, Location, OfferType } from '../../../types/index.js';

// Данные для создания предложения.
// Вместо объекта автора — его id; commentsCount не передаётся, он считается автоматически
export class CreateOfferDto {
  public title!: string;
  public description!: string;
  public postDate!: Date;
  public city!: City;
  public previewImage!: string;
  public images!: string[];
  public isPremium!: boolean;
  public isFavorite!: boolean;
  public rating!: number;
  public type!: OfferType;
  public bedrooms!: number;
  public maxAdults!: number;
  public price!: number;
  public goods!: Good[];
  public authorId!: string;
  public location!: Location;
}
