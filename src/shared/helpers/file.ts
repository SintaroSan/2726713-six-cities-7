import { rm } from 'node:fs/promises';

// Удаляет файл; если его уже нет — не ошибка
export async function deleteFile(filePath: string): Promise<void> {
  await rm(filePath, { force: true });
}
