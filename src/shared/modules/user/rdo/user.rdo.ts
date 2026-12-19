import { Expose, Transform } from 'class-transformer';
import { DEFAULT_AVATAR_PATH } from '../user.constant.js';
import { UserType } from '../../../types/index.js';

// Пользователь в ответе: без пароля и избранного (ТЗ 5.8.6, 5.11.3)
export class UserRdo {
  @Expose()
  public id!: string;

  @Expose()
  public name!: string;

  @Expose()
  public email!: string;

  @Expose()
  @Transform(({ value }: { value?: string }) => value || DEFAULT_AVATAR_PATH)
  public avatarPath!: string;

  @Expose()
  public type!: UserType;
}
