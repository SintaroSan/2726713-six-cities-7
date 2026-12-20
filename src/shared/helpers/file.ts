import { rm } from 'node:fs/promises';

export async function deleteFile(filePath: string): Promise<void> {
  await rm(filePath, { force: true });
}
