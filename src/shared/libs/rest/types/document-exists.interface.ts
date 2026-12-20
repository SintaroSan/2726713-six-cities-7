// Сервис, который умеет проверить, есть ли документ с таким id
export interface DocumentExists {
  exists(documentId: string): Promise<boolean>;
}
