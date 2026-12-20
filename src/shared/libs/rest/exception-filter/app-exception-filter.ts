import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { inject, injectable } from 'inversify';
import mongoose from 'mongoose';
import { ExceptionFilter } from './exception-filter.interface.js';
import { HttpError, ValidationError } from '../errors/http-error.js';
import { ValidationErrorDetail } from '../types/validation-error-detail.type.js';
import { ErrorType } from '../types/error-type.enum.js';
import { Logger } from '../../logger/index.js';
import { Component } from '../../../types/index.js';
import { deleteFile } from '../../../helpers/index.js';

// Текст для клиента при ошибке сервера: детали остаются только в логе
const SERVER_ERROR_MESSAGE = 'Internal server error';
const DOCUMENT_NOT_FOUND_MESSAGE = 'Requested document not found';

type ErrorResponse = {
  error: string;
  type: ErrorType;
  details?: ValidationErrorDetail[];
};

// Ошибки, которые Express сам помечает как ошибки клиента (например, битый JSON в теле запроса)
type ClientError = Error & { status: number };

function isClientError(error: Error): error is ClientError {
  const { status } = error as Partial<ClientError>;
  return typeof status === 'number' && status >= StatusCodes.BAD_REQUEST && status < StatusCodes.INTERNAL_SERVER_ERROR;
}

@injectable()
export class AppExceptionFilter implements ExceptionFilter {
  constructor(
    @inject(Component.Logger) private readonly logger: Logger
  ) {}

  private sendError(res: Response, statusCode: number, body: ErrorResponse): void {
    res.status(statusCode).json(body);
  }

  // Ошибки HTTP: клиент получает код и текст. 4xx — предупреждение без стека, 5xx — ошибка со стеком
  private handleHttpError(error: HttpError, req: Request, res: Response): void {
    const requestLine = `${req.method} ${req.originalUrl} → ${error.statusCode}`;

    if (error.statusCode >= StatusCodes.INTERNAL_SERVER_ERROR) {
      this.logger.error(`${requestLine}: ${error.message}`, error);
    } else {
      this.logger.warn(`${requestLine}: ${error.message}`);
    }

    const details = error instanceof ValidationError ? error.details : undefined;
    this.sendError(res, error.statusCode, { error: error.message, type: error.type, details });
  }

  private handleClientError(error: ClientError, req: Request, res: Response): void {
    this.logger.warn(`${req.method} ${req.originalUrl} → ${error.status}: ${error.message}`);
    this.sendError(res, error.status, { error: error.message, type: ErrorType.Validation });
  }

  // Некорректный идентификатор в адресе (например, /offers/abc): mongoose не может привести его к ObjectId
  private handleCastError(error: mongoose.Error.CastError, req: Request, res: Response): void {
    const message = `Invalid value «${String(error.value)}» for ${error.path}`;
    this.logger.warn(`${req.method} ${req.originalUrl} → 400: ${message}`);
    this.sendError(res, StatusCodes.BAD_REQUEST, { error: message, type: ErrorType.Validation });
  }

  // Документ удалили между проверкой существования и чтением (orFail в сервисе)
  private handleDocumentNotFound(error: mongoose.Error.DocumentNotFoundError, req: Request, res: Response): void {
    this.logger.warn(`${req.method} ${req.originalUrl} → 404: ${error.message}`);
    this.sendError(res, StatusCodes.NOT_FOUND, { error: DOCUMENT_NOT_FOUND_MESSAGE, type: ErrorType.NotFound });
  }

  // Ошибки сервера: полный стек в лог, клиенту — общий текст без внутренних подробностей
  private handleServerError(error: Error, req: Request, res: Response): void {
    this.logger.error(`${req.method} ${req.originalUrl} → 500: ${error.message}`, error);
    this.sendError(res, StatusCodes.INTERNAL_SERVER_ERROR, { error: SERVER_ERROR_MESSAGE, type: ErrorType.Common });
  }

  // Файл уже сохранён UploadFileMiddleware, но запрос не выполнен (например, 403 или 404 после загрузки) —
  // файл больше не нужен. Удаление идёт в фоне и не задерживает ответ
  private removeUploadedFile(req: Request): void {
    const filePath = req.file?.path;

    if (!filePath) {
      return;
    }

    deleteFile(filePath)
      .then(() => this.logger.info(`Uploaded file removed after a failed request: ${filePath}`))
      .catch((deleteError: Error) => this.logger.error(`Cannot remove uploaded file ${filePath}`, deleteError));
  }

  public catch(error: Error, req: Request, res: Response, next: NextFunction): void {
    this.removeUploadedFile(req);

    // Ответ уже начал отправляться — дописать его нельзя, передаём ошибку стандартному обработчику Express
    if (res.headersSent) {
      return next(error);
    }

    if (error instanceof HttpError) {
      return this.handleHttpError(error, req, res);
    }

    if (error instanceof mongoose.Error.CastError) {
      return this.handleCastError(error, req, res);
    }

    if (error instanceof mongoose.Error.DocumentNotFoundError) {
      return this.handleDocumentNotFound(error, req, res);
    }

    if (isClientError(error)) {
      return this.handleClientError(error, req, res);
    }

    this.handleServerError(error, req, res);
  }
}
