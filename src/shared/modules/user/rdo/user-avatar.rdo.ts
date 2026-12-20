import { Expose, Transform } from 'class-transformer';
import { getAvatarUrl } from '../avatar-path.js';

// Ответ на загрузку аватара (схема UserAvatar в specification.yml)
export class UserAvatarRdo {
  @Expose()
  @Transform(({ value }: { value?: string }) => getAvatarUrl(value))
  public avatarPath!: string;
}
