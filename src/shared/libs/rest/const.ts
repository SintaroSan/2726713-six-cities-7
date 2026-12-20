export const OBJECT_ID_PATTERN = /^[0-9a-f]{24}$/i;

export const FILE_SIGNATURES = {
  'image/jpeg': [0xff, 0xd8, 0xff],
  'image/png': [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
} as const;

export type SignedMimeType = keyof typeof FILE_SIGNATURES;
