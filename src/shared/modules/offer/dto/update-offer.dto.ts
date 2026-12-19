import { City, Good, Location, OfferType } from '../../../types/index.js';

// Передаются только изменяемые поля. Автор, дата, рейтинг и счётчик комментариев не меняются
export class UpdateOfferDto {
  public title?: string;
  public description?: string;
  public city?: City;
  public previewImage?: string;
  public images?: string[];
  public isPremium?: boolean;
  public type?: OfferType;
  public bedrooms?: number;
  public maxAdults?: number;
  public price?: number;
  public goods?: Good[];
  public location?: Location;
}
