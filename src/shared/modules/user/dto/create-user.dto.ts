import { IsEmail, IsEnum, IsString, Length } from 'class-validator';
import { UserType } from '../../../types/index.js';

// Данные для создания пользователя (ТЗ 3.1). Пароль приходит в открытом виде и сразу хешируется в сервисе.
// avatarPath без правил: из тела регистрации он отбрасывается (аватар загружается отдельно),
// а импорт моковых данных передаёт его напрямую
export class CreateUserDto {
  @IsString()
  @Length(1, 15)
  public name!: string;

  @IsEmail()
  public email!: string;

  public avatarPath?: string;

  @IsString()
  @Length(6, 12)
  public password!: string;

  @IsEnum(UserType)
  public type!: UserType;
}
