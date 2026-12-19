import { ClassConstructor, plainToInstance } from 'class-transformer';

// Приводит данные (документ или массив документов) к форме ответа:
// в результат попадают только поля, отмеченные @Expose() в классе ответа
export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V[]): T[];
export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V): T;
export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V | V[]): T | T[] {
  return plainToInstance(responseClass, data, { excludeExtraneousValues: true });
}
