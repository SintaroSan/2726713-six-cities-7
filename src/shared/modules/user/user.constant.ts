import { SignedMimeType } from '../../libs/rest/index.js';
import { STATIC_ROUTE } from '../../const/index.js';

export const DEFAULT_AVATAR_PATH = `${STATIC_ROUTE}/default-avatar.svg`;

export const AVATAR_FIELD_NAME = 'avatar';
export const AVATAR_MIME_TYPES: readonly SignedMimeType[] = ['image/jpeg', 'image/png'];
export const AVATAR_MAX_FILE_SIZE = 2 * 1024 * 1024;
