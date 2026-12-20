import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsObject,
  IsString,
  Length,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { LocationDto } from './location.dto.js';
import { OFFER_IMAGES_COUNT } from '../offer.constant.js';
import { City, Good, OfferType } from '../../../types/index.js';

// Данные для создания предложения.
// Правила валидации стоят только у полей, которые передаёт клиент. authorId, postDate и rating
// без правил: из тела запроса они отбрасываются (автор — текущий пользователь, дата — момент
// создания, рейтинг — 0). Импорт моковых данных передаёт их напрямую, минуя валидацию.
// commentsCount и isFavorite не передаются вовсе: счётчик ведёт сервер, избранное своё у каждого
export class CreateOfferDto {
  @IsString()
  @Length(10, 100)
  public title!: string;

  @IsString()
  @Length(20, 1024)
  public description!: string;

  public postDate?: Date;

  @IsEnum(City)
  public city!: City;

  @IsString()
  @Length(1, 256)
  public previewImage!: string;

  @IsArray()
  @ArrayMinSize(OFFER_IMAGES_COUNT)
  @ArrayMaxSize(OFFER_IMAGES_COUNT)
  @IsString({ each: true })
  public images!: string[];

  @IsBoolean()
  public isPremium!: boolean;

  public rating?: number;

  @IsEnum(OfferType)
  public type!: OfferType;

  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms!: number;

  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults!: number;

  @IsInt()
  @Min(100)
  @Max(100_000)
  public price!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsEnum(Good, { each: true })
  public goods!: Good[];

  public authorId!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => LocationDto)
  public location!: LocationDto;
}
