import { Request } from 'express';
import { UserService } from './user-service.interface.js';
import { Middleware, OBJECT_ID_PATTERN, setCurrentUserId, UnauthorizedError, USER_ID_HEADER } from '../../libs/rest/index.js';

export class CurrentUserMiddleware implements Middleware {
  constructor(
    private readonly userService: UserService
  ) {}

  public async execute(req: Request): Promise<void> {
    const userId = req.get(USER_ID_HEADER);

    if (userId === undefined) {
      return;
    }

    if (!OBJECT_ID_PATTERN.test(userId) || !(await this.userService.exists(userId))) {
      throw new UnauthorizedError(`Unknown user «${userId}» in the ${USER_ID_HEADER} header`);
    }

    setCurrentUserId(req, userId);
  }
}
