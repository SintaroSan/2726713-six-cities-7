// Идентификаторы зависимостей для DI-контейнера (inversify).
// Symbol.for гарантирует, что одно и то же имя даёт один и тот же символ во всём приложении.
export const Component = {
  RestApplication: Symbol.for('RestApplication'),
  Logger: Symbol.for('Logger'),
  Config: Symbol.for('Config'),
  DatabaseClient: Symbol.for('DatabaseClient'),
  UserService: Symbol.for('UserService'),
  UserModel: Symbol.for('UserModel'),
  OfferService: Symbol.for('OfferService'),
  OfferModel: Symbol.for('OfferModel'),
  CommentService: Symbol.for('CommentService'),
  CommentModel: Symbol.for('CommentModel'),
  ExceptionFilter: Symbol.for('ExceptionFilter'),
  OfferController: Symbol.for('OfferController'),
  CityController: Symbol.for('CityController'),
  UserController: Symbol.for('UserController'),
  AuthController: Symbol.for('AuthController'),
  CommentController: Symbol.for('CommentController'),
  FavoriteController: Symbol.for('FavoriteController'),
} as const;
