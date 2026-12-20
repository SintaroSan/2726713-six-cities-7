import { Request } from 'express';
import { UnauthorizedError } from './errors/http-error.js';

export const USER_ID_HEADER = 'X-User-Id';

type AnyRequest = Request<unknown, unknown, unknown, unknown>;

const currentUserIds = new WeakMap<AnyRequest, string>();

export function setCurrentUserId(req: AnyRequest, userId: string): void {
  currentUserIds.set(req, userId);
}

export function getCurrentUserId(req: AnyRequest): string | undefined {
  return currentUserIds.get(req);
}

export function requireCurrentUserId(req: AnyRequest): string {
  const userId = getCurrentUserId(req);

  if (!userId) {
    throw new UnauthorizedError(`Authorization required: pass the user id in the ${USER_ID_HEADER} header`);
  }

  return userId;
}
