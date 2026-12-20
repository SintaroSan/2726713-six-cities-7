import { Request } from 'express';
import { UnauthorizedError } from './errors/http-error.js';

// Временно, до авторизации по JWT (модуль 8): текущий пользователь передаётся заголовком.
// Middleware, которая его определяет, запоминает id для запроса; контроллеры читают через эти функции.
// WeakMap не мешает сборщику мусора удалить запрос, когда он обработан
export const USER_ID_HEADER = 'X-User-Id';

// Любой запрос, независимо от типов параметров, тела и строки запроса
type AnyRequest = Request<unknown, unknown, unknown, unknown>;

const currentUserIds = new WeakMap<AnyRequest, string>();

export function setCurrentUserId(req: AnyRequest, userId: string): void {
  currentUserIds.set(req, userId);
}

export function getCurrentUserId(req: AnyRequest): string | undefined {
  return currentUserIds.get(req);
}

// Для маршрутов, где без пользователя нельзя: 401, если он не передан
export function requireCurrentUserId(req: AnyRequest): string {
  const userId = getCurrentUserId(req);

  if (!userId) {
    throw new UnauthorizedError(`Authorization required: pass the user id in the ${USER_ID_HEADER} header`);
  }

  return userId;
}
