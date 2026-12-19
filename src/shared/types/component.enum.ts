// Идентификаторы зависимостей для DI-контейнера (inversify).
// Symbol.for гарантирует, что одно и то же имя даёт один и тот же символ во всём приложении.
export const Component = {
  RestApplication: Symbol.for('RestApplication'),
  Logger: Symbol.for('Logger'),
  Config: Symbol.for('Config'),
} as const;
