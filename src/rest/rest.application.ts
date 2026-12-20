import { once } from 'node:events';
import express, { Express, NextFunction, Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { Logger } from '../shared/libs/logger/index.js';
import { Config, RestSchema } from '../shared/libs/config/index.js';
import { DatabaseClient } from '../shared/libs/database-client/index.js';
import { ExceptionFilter, HttpController, NotFoundError, toRequestHandler } from '../shared/libs/rest/index.js';
import { CurrentUserMiddleware, UserService } from '../shared/modules/user/index.js';
import { Component } from '../shared/types/index.js';
import { getMongoURI } from '../shared/helpers/index.js';

@injectable()
export class RestApplication {
  private readonly server: Express = express();

  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
    @inject(Component.DatabaseClient) private readonly databaseClient: DatabaseClient,
    @inject(Component.ExceptionFilter) private readonly exceptionFilter: ExceptionFilter,
    @inject(Component.OfferController) private readonly offerController: HttpController,
    @inject(Component.CityController) private readonly cityController: HttpController,
    @inject(Component.UserController) private readonly userController: HttpController,
    @inject(Component.AuthController) private readonly authController: HttpController,
    @inject(Component.CommentController) private readonly commentController: HttpController,
    @inject(Component.FavoriteController) private readonly favoriteController: HttpController,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {}

  private async initDatabase(): Promise<void> {
    const mongoUri = getMongoURI(
      this.config.get('DB_USER'),
      this.config.get('DB_PASSWORD'),
      this.config.get('DB_HOST'),
      this.config.get('DB_PORT'),
      this.config.get('DB_NAME'),
    );

    return this.databaseClient.connect(mongoUri);
  }

  // Middleware уровня приложения: разбор тела запроса в формате JSON
  // и (временно, до JWT) определение текущего пользователя по заголовку X-User-Id
  private initMiddleware(): void {
    this.server.use(express.json());
    this.server.use(toRequestHandler(new CurrentUserMiddleware(this.userService)));
  }

  // Адреса ресурсов — как в specification/specification.yml
  private initControllers(): void {
    this.server.use('/offers/:offerId/comments', this.commentController.router);
    this.server.use('/offers', this.offerController.router);
    this.server.use('/cities', this.cityController.router);
    this.server.use('/users/me/favorites', this.favoriteController.router);
    this.server.use('/users', this.userController.router);
    this.server.use('/auth', this.authController.router);

    // Запрос, который не подошёл ни к одному маршруту, — 404 в общем формате ошибок.
    // Исключение из middleware Express сам передаёт в обработчик ошибок
    this.server.use((req: Request) => {
      throw new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`);
    });
  }

  // Express узнаёт обработчик ошибок по четырём параметрам
  private initExceptionFilters(): void {
    this.server.use((error: Error, req: Request, res: Response, next: NextFunction) => {
      this.exceptionFilter.catch(error, req, res, next);
    });
  }

  private async initServer(): Promise<void> {
    const httpServer = this.server.listen(this.config.get('PORT'));
    // Ошибка запуска (например, порт занят) придёт событием error — once превратит её в исключение
    await once(httpServer, 'listening');
  }

  public async init(): Promise<void> {
    this.logger.info('Application initialization');
    this.logger.info(`Get value from env $PORT: ${this.config.get('PORT')}`);

    this.logger.info('Init database…');
    await this.initDatabase();
    this.logger.info('Init database completed');

    this.initMiddleware();
    this.logger.info('App-level middleware registered');

    this.initControllers();
    this.logger.info('Controllers registered');

    this.initExceptionFilters();
    this.logger.info('Exception filter registered');

    await this.initServer();
    this.logger.info(`Server started on http://localhost:${this.config.get('PORT')}`);
  }
}
