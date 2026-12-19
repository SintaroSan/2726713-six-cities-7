import { defaultClasses, getModelForClass, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { Types } from 'mongoose';
import { User, UserType } from '../../types/index.js';
import { createSHA256 } from '../../helpers/index.js';
// Только тип: импорт класса в рантайме создал бы цикл user ↔ offer
import type { OfferEntity } from '../offer/offer.entity.js';

// Добавляет к типу сущности служебные поля документа: _id и id
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface UserEntity extends defaultClasses.Base {}

// Коллекция users. timestamps: true — mongoose сам ведёт поля createdAt и updatedAt
@modelOptions({
  schemaOptions: {
    collection: 'users',
    timestamps: true,
  },
})
// defaultClasses.TimeStamps описывает createdAt и updatedAt для TypeScript
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class UserEntity extends defaultClasses.TimeStamps implements User {
  @prop({ required: true, trim: true, minlength: 1, maxlength: 15 })
  public name!: string;

  @prop({ required: true, unique: true, trim: true })
  public email!: string;

  @prop({ required: false, trim: true })
  public avatarPath?: string;

  // В базе хранится только хеш пароля
  @prop({ required: true })
  private password?: string;

  @prop({ required: true, type: () => String, enum: UserType })
  public type!: UserType;

  // Избранные предложения. Ссылка по имени модели — по той же причине, что и import type выше
  @prop({ ref: 'OfferEntity', type: () => [Types.ObjectId], default: [] })
  public favorites!: Ref<OfferEntity>[];

  constructor(userData: User) {
    super();

    this.name = userData.name;
    this.email = userData.email;
    this.avatarPath = userData.avatarPath;
    this.type = userData.type;
  }

  public setPassword(password: string, salt: string): void {
    this.password = createSHA256(password, salt);
  }

  public getPassword(): string | undefined {
    return this.password;
  }
}

export const UserModel = getModelForClass(UserEntity);
