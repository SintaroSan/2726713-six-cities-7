import { Expose, Transform } from 'class-transformer';
import { getAvatarUrl } from '../avatar-path.js';

export class UserAvatarRdo {
  @Expose()
  @Transform(({ value }: { value?: string }) => getAvatarUrl(value))
  public avatarPath!: string;
}
