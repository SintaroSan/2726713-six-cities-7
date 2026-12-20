import { Request } from 'express';
import { UserService } from './user-service.interface.js';
import { Middleware, OBJECT_ID_PATTERN, setCurrentUserId, UnauthorizedError, USER_ID_HEADER } from '../../libs/rest/index.js';

// Временно, до авторизации по JWT (модуль 8): определяет текущего пользователя по заголовку X-User-Id.
// Нет заголовка — запрос анонимный. Заголовок с неизвестным id — 401.
// В модуле 8 эту middleware заменит проверка токена; контроллеры при этом не изменятся
export class CurrentUserMiddleware implements Middleware {
  constructor(
    private readonly userService: UserService
  ) {}

  public async execute(req: Request): Promise<void> {
    const userId = req.get(USER_ID_HEADER);

    if (userId === undefined) {
      return;
    }

    if (!OBJECT_ID_PATTERN.test(userId) || !(await this.userService.findById(userId))) {
      throw new UnauthorizedError(`Unknown user «${userId}» in the ${USER_ID_HEADER} header`);
    }

    setCurrentUserId(req, userId);
  }
}
