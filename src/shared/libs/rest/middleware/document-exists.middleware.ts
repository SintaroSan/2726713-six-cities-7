import { Request } from 'express';
import { Middleware } from './middleware.interface.js';
import { NotFoundError } from '../errors/http-error.js';
import { DocumentExists } from '../types/document-exists.interface.js';

// 404 до вызова обработчика, если документа с id из параметра пути нет.
// Ставится после ValidateObjectIdMiddleware, поэтому id здесь уже корректный
export class DocumentExistsMiddleware implements Middleware {
  constructor(
    private readonly service: DocumentExists,
    private readonly entityName: string,
    private readonly paramName: string,
  ) {}

  public async execute(req: Request): Promise<void> {
    const documentId = String(req.params[this.paramName]);

    if (!(await this.service.exists(documentId))) {
      throw new NotFoundError(`${this.entityName} ${documentId} not found`);
    }
  }
}
