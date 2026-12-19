import { UserType } from '../../../types/index.js';

// Данные для создания пользователя. Пароль приходит в открытом виде и сразу хешируется в сервисе
export class CreateUserDto {
  public name!: string;
  public email!: string;
  public avatarPath?: string;
  public password!: string;
  public type!: UserType;
}
