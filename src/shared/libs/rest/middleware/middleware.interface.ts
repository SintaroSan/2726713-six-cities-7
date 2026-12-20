import { Request, Response } from 'express';

// Промежуточный обработчик маршрута: выполняется до обработчика контроллера.
// Чтобы остановить запрос — выбросить ошибку (её обработает фильтр исключений).
// Если execute завершился без ошибки, запрос идёт дальше: next() вызывает обёртка toRequestHandler
export interface Middleware {
  execute(req: Request, res: Response): void | Promise<void>;
}
