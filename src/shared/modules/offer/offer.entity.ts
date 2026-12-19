import { defaultClasses, getModelForClass, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { City, Good, OfferType } from '../../types/index.js';
import { UserEntity } from '../user/index.js';

// Координаты — вложенный объект без собственного _id
@modelOptions({ schemaOptions: { _id: false } })
export class LocationEntity {
  @prop({ required: true })
  public latitude!: number;

  @prop({ required: true })
  public longitude!: number;
}

// Добавляет к типу сущности служебные поля документа: _id и id
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface OfferEntity extends defaultClasses.Base {}

@modelOptions({
  schemaOptions: {
    collection: 'offers',
    timestamps: true,
  },
})
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class OfferEntity extends defaultClasses.TimeStamps {
  @prop({ required: true, trim: true, minlength: 10, maxlength: 100 })
  public title!: string;

  @prop({ required: true, trim: true, minlength: 20, maxlength: 1024 })
  public description!: string;

  // По умолчанию — момент создания; импорт передаёт дату из TSV
  @prop({ required: true, default: () => new Date() })
  public postDate!: Date;

  @prop({ required: true, type: () => String, enum: City })
  public city!: City;

  @prop({ required: true })
  public previewImage!: string;

  @prop({ required: true, type: () => [String] })
  public images!: string[];

  @prop({ required: true, default: false })
  public isPremium!: boolean;

  // Средняя оценка по комментариям. 0 — оценок ещё нет.
  // Флага «Избранное» в документе нет: он свой у каждого пользователя и вычисляется при ответе
  @prop({ required: true, default: 0, min: 0, max: 5 })
  public rating!: number;

  @prop({ required: true, type: () => String, enum: OfferType })
  public type!: OfferType;

  @prop({ required: true, min: 1, max: 8 })
  public bedrooms!: number;

  @prop({ required: true, min: 1, max: 10 })
  public maxAdults!: number;

  @prop({ required: true, min: 100, max: 100_000 })
  public price!: number;

  @prop({ required: true, type: () => [String], enum: Good })
  public goods!: Good[];

  // Ссылка на документ из коллекции users (хранится ObjectId автора)
  @prop({ required: true, ref: () => UserEntity })
  public authorId!: Ref<UserEntity>;

  // Считается автоматически: +1 при каждом новом комментарии
  @prop({ required: true, default: 0 })
  public commentsCount!: number;

  @prop({ required: true, type: () => LocationEntity })
  public location!: LocationEntity;
}

export const OfferModel = getModelForClass(OfferEntity);
