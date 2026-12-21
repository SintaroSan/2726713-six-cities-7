import { createSecretKey, KeyObject } from 'node:crypto';
import { inject, injectable } from 'inversify';
import { errors, jwtVerify, SignJWT } from 'jose';
import { AuthService } from './auth-service.interface.js';
import { JWT_ALGORITHM, JWT_EXPIRATION_TIME } from './auth.constant.js';
import { OBJECT_ID_PATTERN, UnauthorizedError } from '../../libs/rest/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';

@injectable()
export class DefaultAuthService implements AuthService {
  private readonly secretKey: KeyObject;

  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.Config) config: Config<RestSchema>,
  ) {
    this.secretKey = createSecretKey(config.get('JWT_SECRET'), 'utf-8');
  }

  public async createToken(userId: string): Promise<string> {
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: JWT_ALGORITHM })
      .setSubject(userId)
      .setIssuedAt()
      .setExpirationTime(JWT_EXPIRATION_TIME)
      .sign(this.secretKey);

    this.logger.info(`Token issued for user ${userId}`);
    return token;
  }

  public async verifyToken(token: string): Promise<string> {
    try {
      const { payload } = await jwtVerify(token, this.secretKey, { algorithms: [JWT_ALGORITHM] });

      if (typeof payload.sub !== 'string' || !OBJECT_ID_PATTERN.test(payload.sub)) {
        throw new UnauthorizedError('Invalid token: no user id');
      }

      return payload.sub;
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        throw error;
      }

      if (error instanceof errors.JWTExpired) {
        throw new UnauthorizedError('Token expired: log in again');
      }

      throw new UnauthorizedError('Invalid token');
    }
  }
}
