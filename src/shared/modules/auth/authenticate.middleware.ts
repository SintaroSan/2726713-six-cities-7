import { Request } from 'express';
import { AuthService } from './auth-service.interface.js';
import { BEARER_TOKEN_PATTERN } from './auth.constant.js';
import { Middleware, setCurrentUserId, UnauthorizedError } from '../../libs/rest/index.js';

export class AuthenticateMiddleware implements Middleware {
  constructor(
    private readonly authService: AuthService
  ) {}

  public async execute(req: Request): Promise<void> {
    const header = req.get('Authorization');

    if (header === undefined) {
      return;
    }

    const [, token] = header.match(BEARER_TOKEN_PATTERN) ?? [];

    if (!token) {
      throw new UnauthorizedError('Authorization header must look like «Bearer <token>»');
    }

    setCurrentUserId(req, await this.authService.verifyToken(token));
  }
}
