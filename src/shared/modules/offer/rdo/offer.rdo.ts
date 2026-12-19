import { Expose, Type } from 'class-transformer';
import { OfferPreviewRdo } from './offer-preview.rdo.js';
import { LocationRdo } from './location.rdo.js';
import { UserRdo } from '../../user/rdo/user.rdo.js';
import { Good } from '../../../types/index.js';

// Полная форма предложения (ТЗ 5.5.2): поля краткой формы + остальные
export class OfferRdo extends OfferPreviewRdo {
  @Expose()
  public description!: string;

  @Expose()
  public images!: string[];

  @Expose()
  public bedrooms!: number;

  @Expose()
  public maxAdults!: number;

  @Expose()
  public goods!: Good[];

  // В документе поле называется authorId и после populate содержит пользователя
  @Expose({ name: 'authorId' })
  @Type(() => UserRdo)
  public author!: UserRdo;

  @Expose()
  @Type(() => LocationRdo)
  public location!: LocationRdo;
}
