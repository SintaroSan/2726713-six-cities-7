import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { UserService } from './user-service.interface.js';
import { OfferService } from '../offer/offer-service.interface.js';
import { markFavorites } from '../offer/offer-favorites.js';
import { OfferPreviewRdo } from '../offer/rdo/offer-preview.rdo.js';
import {
  Controller,
  DocumentExistsMiddleware,
  HttpMethod,
  requireCurrentUserId,
  RequireCurrentUserMiddleware,
  ValidateObjectIdMiddleware,
} from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';
import { mapToResponse } from '../../helpers/index.js';

type OfferParams = {
  offerId: string;
};

// Избранное текущего пользователя. Подключается по адресу /users/me/favorites (ТЗ 5.13, 5.14)
@injectable()
export class FavoriteController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.OfferService) private readonly offerService: OfferService,
  ) {
    super(logger);

    const requireUser = new RequireCurrentUserMiddleware();
    const validateOfferId = new ValidateObjectIdMiddleware('offerId');
    const offerExists = new DocumentExistsMiddleware(this.offerService, 'Offer', 'offerId');

    this.addRoute({ path: '/', method: HttpMethod.Get, handler: this.index, middlewares: [requireUser] });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Put,
      handler: this.create,
      middlewares: [requireUser, validateOfferId, offerExists],
    });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Delete,
      handler: this.remove,
      middlewares: [requireUser, validateOfferId, offerExists],
    });
  }

  public async index(req: Request, res: Response): Promise<void> {
    const userId = requireCurrentUserId(req);
    const offers = await this.offerService.findFavorites(userId);
    const favoriteIds = new Set(offers.map((offer) => offer.id));
    this.ok(res, mapToResponse(OfferPreviewRdo, markFavorites(offers, favoriteIds)));
  }

  // PUT: повторное добавление ничего не меняет
  public async create(req: Request<OfferParams>, res: Response): Promise<void> {
    await this.userService.addToFavorites(requireCurrentUserId(req), req.params.offerId);
    this.noContent(res);
  }

  public async remove(req: Request<OfferParams>, res: Response): Promise<void> {
    await this.userService.removeFromFavorites(requireCurrentUserId(req), req.params.offerId);
    this.noContent(res);
  }
}
