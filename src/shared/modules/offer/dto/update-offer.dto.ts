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
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { LocationDto } from './location.dto.js';
import { OFFER_IMAGES_COUNT } from '../offer.constant.js';
import { City, Good, OfferType } from '../../../types/index.js';

// Передаются только изменяемые поля — правила те же, что при создании, но все поля необязательны.
// Автор, дата, рейтинг и счётчик комментариев не меняются
export class UpdateOfferDto {
  @IsOptional()
  @IsString()
  @Length(10, 100)
  public title?: string;

  @IsOptional()
  @IsString()
  @Length(20, 1024)
  public description?: string;

  @IsOptional()
  @IsEnum(City)
  public city?: City;

  @IsOptional()
  @IsString()
  @Length(1, 256)
  public previewImage?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(OFFER_IMAGES_COUNT)
  @ArrayMaxSize(OFFER_IMAGES_COUNT)
  @IsString({ each: true })
  public images?: string[];

  @IsOptional()
  @IsBoolean()
  public isPremium?: boolean;

  @IsOptional()
  @IsEnum(OfferType)
  public type?: OfferType;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults?: number;

  @IsOptional()
  @IsInt()
  @Min(100)
  @Max(100_000)
  public price?: number;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsEnum(Good, { each: true })
  public goods?: Good[];

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => LocationDto)
  public location?: LocationDto;
}
