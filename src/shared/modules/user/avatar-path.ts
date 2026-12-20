import { DEFAULT_AVATAR_PATH } from './user.constant.js';
import { UPLOAD_ROUTE } from '../../const/index.js';

// В базе хранится имя загруженного файла. У пользователей из импорта (CLI --import) — полная ссылка
const ABSOLUTE_URL_PATTERN = /^https?:\/\//i;

// Загруженный через сервис файл (лежит в UPLOAD_DIRECTORY)
export function isUploadedAvatar(avatarPath?: string): avatarPath is string {
  return Boolean(avatarPath) && !ABSOLUTE_URL_PATTERN.test(avatarPath as string);
}

// Адрес аватара для ответа клиенту
export function getAvatarUrl(avatarPath?: string): string {
  if (!avatarPath) {
    return DEFAULT_AVATAR_PATH;
  }

  return isUploadedAvatar(avatarPath) ? `${UPLOAD_ROUTE}/${avatarPath}` : avatarPath;
}
