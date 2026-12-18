import { User } from './user.type.js';

// Заготовки, которые команда --generate получает с JSON-сервера (mocks/mock-server-data.json)
export type MockServerData = {
  titles: string[];
  descriptions: string[];
  previewImages: string[];
  images: string[];
  users: User[];
};
