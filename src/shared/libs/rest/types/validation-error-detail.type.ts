// Одна ошибка валидации в ответе клиенту (поле details схемы Error в specification.yml)
export type ValidationErrorDetail = {
  property: string;
  value?: unknown;
  messages: string[];
};
