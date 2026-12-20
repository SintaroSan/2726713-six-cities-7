import { Expose, Transform } from 'class-transformer';
import { getAvatarUrl } from '../avatar-path.js';
import { UserType } from '../../../types/index.js';

export class UserRdo {
  @Expose()
  public id!: string;

  @Expose()
  public name!: string;

  @Expose()
  public email!: string;

  @Expose()
  @Transform(({ value }: { value?: string }) => getAvatarUrl(value))
  public avatarPath!: string;

  @Expose()
  public type!: UserType;
}
