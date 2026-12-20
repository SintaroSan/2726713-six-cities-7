import { Request } from 'express';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate, ValidationError as ClassValidatorError } from 'class-validator';
import { Middleware } from './middleware.interface.js';
import { BadRequestError, ValidationError } from '../errors/http-error.js';
import { ValidationErrorDetail } from '../types/validation-error-detail.type.js';

// Значения этих полей не возвращаются в ответе об ошибке
const HIDDEN_VALUE_PROPERTIES = new Set(['password']);

// Ошибки вложенных объектов (например, location.latitude) разворачиваются в плоский список
function collectDetails(errors: ClassValidatorError[], parentPath = ''): ValidationErrorDetail[] {
  return errors.flatMap((error) => {
    const property = parentPath ? `${parentPath}.${error.property}` : error.property;
    const value: unknown = HIDDEN_VALUE_PROPERTIES.has(error.property) ? undefined : error.value;
    const ownDetails = error.constraints
      ? [{ property, value, messages: Object.values(error.constraints) }]
      : [];

    return [...ownDetails, ...collectDetails(error.children ?? [], property)];
  });
}

// Проверяет тело запроса по правилам DTO (декораторы class-validator).
// Поля без правил отбрасываются (whitelist): клиент не может сам выставить, например, рейтинг.
// Дальше обработчик получает в req.body уже очищенный экземпляр DTO
export class ValidateDtoMiddleware implements Middleware {
  constructor(
    private readonly dtoClass: ClassConstructor<object>
  ) {}

  public async execute(req: Request): Promise<void> {
    const body: unknown = req.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new BadRequestError('Request body must be a JSON object');
    }

    const dtoInstance = plainToInstance(this.dtoClass, body);
    const errors = await validate(dtoInstance, { whitelist: true });

    if (errors.length > 0) {
      throw new ValidationError(collectDetails(errors));
    }

    req.body = dtoInstance;
  }
}
