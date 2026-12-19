// Тип ошибки в ответе клиенту (поле type, см. схему Error в specification.yml)
export enum ErrorType {
  Validation = 'VALIDATION_ERROR',
  Authorization = 'AUTHORIZATION_ERROR',
  Forbidden = 'FORBIDDEN_ERROR',
  NotFound = 'NOT_FOUND_ERROR',
  Conflict = 'CONFLICT_ERROR',
  Common = 'COMMON_ERROR',
}
