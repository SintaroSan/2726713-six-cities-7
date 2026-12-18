import { User } from './user.type.js';

// Комментарий (ТЗ, п. 3.3)
export type Comment = {
  text: string; // 5–1024 символа
  postDate: Date; // Дата публикации
  rating: number; // 1–5
  author: User; // Автор комментария
};
