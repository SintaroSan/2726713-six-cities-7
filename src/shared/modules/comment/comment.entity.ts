import { defaultClasses, getModelForClass, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { OfferEntity } from '../offer/offer.entity.js';
import { UserEntity } from '../user/user.entity.js';

// Добавляет к типу сущности служебные поля документа: _id и id
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface CommentEntity extends defaultClasses.Base {}

// Коллекция comments. Дата публикации комментария — служебное поле createdAt (ТЗ 3.3: при создании не передаётся)
@modelOptions({
  schemaOptions: {
    collection: 'comments',
    timestamps: true,
  },
})
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class CommentEntity extends defaultClasses.TimeStamps {
  @prop({ required: true, trim: true })
  public text!: string;

  @prop({ required: true })
  public rating!: number;

  // Предложение, к которому оставлен комментарий
  @prop({ required: true, ref: () => OfferEntity })
  public offerId!: Ref<OfferEntity>;

  @prop({ required: true, ref: () => UserEntity })
  public authorId!: Ref<UserEntity>;
}

export const CommentModel = getModelForClass(CommentEntity);
