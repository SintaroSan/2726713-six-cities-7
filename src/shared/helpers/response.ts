import { ClassConstructor, plainToInstance } from 'class-transformer';

export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V[]): T[];
export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V): T;
export function mapToResponse<T, V>(responseClass: ClassConstructor<T>, data: V | V[]): T | T[] {
  return plainToInstance(responseClass, data, { excludeExtraneousValues: true });
}
