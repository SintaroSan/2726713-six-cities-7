import { Router } from 'express';

export interface HttpController {
  readonly router: Router;
}
