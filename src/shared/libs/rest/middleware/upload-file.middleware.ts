import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Request, RequestHandler, Response } from 'express';
import multer, { MulterError } from 'multer';
import { extension } from 'mime-types';
import { nanoid } from 'nanoid';
import { Middleware } from './middleware.interface.js';
import { BadRequestError } from '../errors/http-error.js';
import { FILE_SIGNATURES, SignedMimeType } from '../const.js';

const BYTES_IN_MEGABYTE = 1024 * 1024;

export type UploadFileOptions = {
  // Куда сохранять файл
  directory: string;
  // Имя поля формы multipart/form-data, в котором приходит файл
  fieldName: string;
  allowedTypes: readonly SignedMimeType[];
  // Максимальный размер файла, байт
  maxFileSize: number;
};

function isAllowedType(mimeType: string, allowedTypes: readonly string[]): mimeType is SignedMimeType {
  return allowedTypes.includes(mimeType);
}

function hasSignature(content: Buffer, signature: readonly number[]): boolean {
  return signature.every((byte, index) => content[index] === byte);
}

// Принимает один файл из multipart/form-data, проверяет его и сохраняет под уникальным именем.
// Файл сначала читается в память (не больше maxFileSize), поэтому неподходящий файл на диск не попадает.
// После сохранения в req.file заполняются filename и path — как у дискового хранилища multer
export class UploadFileMiddleware implements Middleware {
  private readonly receiveFile: RequestHandler;

  constructor(
    private readonly options: UploadFileOptions
  ) {
    this.receiveFile = multer({
      storage: multer.memoryStorage(),
      limits: { fileSize: options.maxFileSize, files: 1 },
    }).single(options.fieldName);
  }

  private describeMulterError(error: MulterError): string {
    switch (error.code) {
      case 'LIMIT_FILE_SIZE':
        return `File is too large: maximum ${this.options.maxFileSize / BYTES_IN_MEGABYTE} MB`;
      case 'LIMIT_FILE_COUNT':
        return `Only one file is allowed in the «${this.options.fieldName}» field`;
      case 'LIMIT_UNEXPECTED_FILE':
        return `Unexpected file field «${String(error.field)}»: send the file in the «${this.options.fieldName}» field`;
      default:
        return error.message;
    }
  }

  // multer работает через колбэк next — превращаем его в промис.
  // Ошибки разбора (слишком большой файл, лишнее поле, оборванная форма) — ошибки клиента
  private receive(req: Request, res: Response): Promise<void> {
    return new Promise((resolve, reject) => {
      this.receiveFile(req, res, (error?: unknown) => {
        if (error instanceof MulterError) {
          return reject(new BadRequestError(this.describeMulterError(error)));
        }

        if (error instanceof Error) {
          return reject(new BadRequestError(`Invalid multipart/form-data request: ${error.message}`));
        }

        resolve();
      });
    });
  }

  private checkFile(file: Express.Multer.File | undefined): asserts file is Express.Multer.File & { mimetype: SignedMimeType } {
    const { fieldName, allowedTypes } = this.options;

    if (!file) {
      throw new BadRequestError(`File is required: send it as multipart/form-data in the «${fieldName}» field`);
    }

    if (!isAllowedType(file.mimetype, allowedTypes)) {
      throw new BadRequestError(`Unsupported file type ${file.mimetype}: allowed ${allowedTypes.join(', ')}`);
    }

    if (!hasSignature(file.buffer, FILE_SIGNATURES[file.mimetype])) {
      throw new BadRequestError(`File content does not match the declared type ${file.mimetype}`);
    }
  }

  public async execute(req: Request, res: Response): Promise<void> {
    await this.receive(req, res);

    const { file } = req;
    this.checkFile(file);

    const fileName = `${nanoid()}.${extension(file.mimetype)}`;
    const filePath = join(this.options.directory, fileName);
    await writeFile(filePath, file.buffer);

    file.destination = this.options.directory;
    file.filename = fileName;
    file.path = filePath;
  }
}

// Файл, сохранённый UploadFileMiddleware. Без неё в маршруте — ошибка клиента
export function requireUploadedFile(req: Request): Express.Multer.File {
  if (!req.file?.path) {
    throw new BadRequestError('File is required');
  }

  return req.file;
}
