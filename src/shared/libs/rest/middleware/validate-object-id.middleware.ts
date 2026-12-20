import { Request } from 'express';
import { Middleware } from './middleware.interface.js';
import { BadRequestError } from '../errors/http-error.js';
import { OBJECT_ID_PATTERN } from '../const.js';

// Проверяет, что параметр пути (например, offerId) похож на идентификатор MongoDB
export class ValidateObjectIdMiddleware implements Middleware {
  constructor(
    private readonly paramName: string
  ) {}

  public execute(req: Request): void {
    const value = req.params[this.paramName];

    if (typeof value !== 'string' || !OBJECT_ID_PATTERN.test(value)) {
      throw new BadRequestError(`Invalid ${this.paramName} «${String(value)}»: expected a 24-character hexadecimal id`);
    }
  }
}
