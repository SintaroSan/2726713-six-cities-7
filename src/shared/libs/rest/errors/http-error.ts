import { StatusCodes } from 'http-status-codes';
import { ErrorType } from '../types/error-type.enum.js';

// Ошибка, о которой нужно сообщить клиенту: код состояния, тип и текст попадают в ответ
export class HttpError extends Error {
  constructor(
    public readonly statusCode: StatusCodes,
    public readonly type: ErrorType,
    message: string,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.BAD_REQUEST, ErrorType.Validation, message);
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.UNAUTHORIZED, ErrorType.Authorization, message);
  }
}

export class ForbiddenError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.FORBIDDEN, ErrorType.Forbidden, message);
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.NOT_FOUND, ErrorType.NotFound, message);
  }
}

export class ConflictError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.CONFLICT, ErrorType.Conflict, message);
  }
}

export class NotImplementedError extends HttpError {
  constructor(message: string) {
    super(StatusCodes.NOT_IMPLEMENTED, ErrorType.Common, message);
  }
}
