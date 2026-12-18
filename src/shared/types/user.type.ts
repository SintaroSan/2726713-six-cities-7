import { UserType } from './user-type.enum.js';

// Пользователь (ТЗ, п. 3.1).
// Пароля здесь нет намеренно: в открытом виде он нигде не хранится и не возвращается клиенту.
// Он появится позже — в данных для регистрации и в виде хеша в базе.
export type User = {
  name: string;
  email: string;
  avatarPath?: string;
  type: UserType;
};
