import { Router } from 'express';

// Всё, что приложению нужно от контроллера: набор его маршрутов
export interface HttpController {
  readonly router: Router;
}
