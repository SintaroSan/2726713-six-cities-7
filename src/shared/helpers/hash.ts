import { createHmac } from 'node:crypto';

// Хеш строки с солью: пароль хранится в базе только в таком виде (ТЗ 5.8.7)
export function createSHA256(line: string, salt: string): string {
  return createHmac('sha256', salt).update(line).digest('hex');
}
