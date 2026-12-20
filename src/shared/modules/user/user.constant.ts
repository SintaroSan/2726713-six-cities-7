import { SignedMimeType } from '../../libs/rest/index.js';
import { STATIC_ROUTE } from '../../const/index.js';

// Аватар по умолчанию, если пользователь не загрузил свой (ТЗ 3.1.3). Файл лежит в папке static
export const DEFAULT_AVATAR_PATH = `${STATIC_ROUTE}/default-avatar.svg`;

// Загрузка аватара: поле формы, допустимые форматы (ТЗ 3.1.1 — jpg или png) и размер
export const AVATAR_FIELD_NAME = 'avatar';
export const AVATAR_MIME_TYPES: readonly SignedMimeType[] = ['image/jpeg', 'image/png'];
export const AVATAR_MAX_FILE_SIZE = 2 * 1024 * 1024;
