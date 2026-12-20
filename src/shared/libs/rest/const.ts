// Идентификатор MongoDB — 24 шестнадцатеричных символа (как pattern ObjectId в specification.yml)
export const OBJECT_ID_PATTERN = /^[0-9a-f]{24}$/i;

// Первые байты файлов изображений. Тип файла (mimetype) сообщает клиент, а по этим байтам видно,
// что внутри действительно jpg или png
export const FILE_SIGNATURES = {
  'image/jpeg': [0xff, 0xd8, 0xff],
  'image/png': [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
} as const;

export type SignedMimeType = keyof typeof FILE_SIGNATURES;
