import { DEFAULT_AVATAR_PATH } from './user.constant.js';
import { UPLOAD_ROUTE } from '../../const/index.js';

const ABSOLUTE_URL_PATTERN = /^https?:\/\//i;

export function isUploadedAvatar(avatarPath?: string): avatarPath is string {
  return Boolean(avatarPath) && !ABSOLUTE_URL_PATTERN.test(avatarPath as string);
}

export function getAvatarUrl(avatarPath?: string): string {
  if (!avatarPath) {
    return DEFAULT_AVATAR_PATH;
  }

  return isUploadedAvatar(avatarPath) ? `${UPLOAD_ROUTE}/${avatarPath}` : avatarPath;
}
