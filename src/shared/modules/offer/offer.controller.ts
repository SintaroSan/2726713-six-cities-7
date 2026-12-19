import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { OfferService } from './offer-service.interface.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { OfferRdo } from './rdo/offer.rdo.js';
import { OfferPreviewRdo } from './rdo/offer-preview.rdo.js';
import { UserService } from '../user/user-service.interface.js';
import { BadRequestError, Controller, HttpMethod, NotFoundError } from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';
import { mapToResponse } from '../../helpers/index.js';

type OfferParams = {
  offerId: string;
};

type OffersQuery = {
  limit?: string;
};

@injectable()
export class OfferController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {
    super(logger);

    this.addRoute({ path: '/', method: HttpMethod.Get, handler: this.getOffers });
    this.addRoute({ path: '/', method: HttpMethod.Post, handler: this.createOffer });
    this.addRoute({ path: '/:offerId', method: HttpMethod.Get, handler: this.getOffer });
    this.addRoute({ path: '/:offerId', method: HttpMethod.Patch, handler: this.updateOffer });
    this.addRoute({ path: '/:offerId', method: HttpMethod.Delete, handler: this.deleteOffer });
  }

  // limit необязателен; если передан — целое число больше 0
  private parseLimit(limit?: string): number | undefined {
    if (limit === undefined) {
      return undefined;
    }

    const parsedLimit = Number(limit);

    if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
      throw new BadRequestError(`Parameter limit must be a positive integer, got «${limit}»`);
    }

    return parsedLimit;
  }

  public async getOffers(req: Request<unknown, unknown, unknown, OffersQuery>, res: Response): Promise<void> {
    const offers = await this.offerService.find(this.parseLimit(req.query.limit));
    this.ok(res, mapToResponse(OfferPreviewRdo, offers));
  }

  public async createOffer(req: Request<unknown, unknown, CreateOfferDto>, res: Response): Promise<void> {
    const author = await this.userService.findById(req.body.authorId);

    if (!author) {
      throw new BadRequestError(`Author ${req.body.authorId} not found`);
    }

    const offer = await this.offerService.create(req.body);
    // Повторное чтение — чтобы вернуть предложение вместе с данными автора
    const createdOffer = await this.offerService.findById(offer.id);
    this.created(res, mapToResponse(OfferRdo, createdOffer));
  }

  public async getOffer(req: Request<OfferParams>, res: Response): Promise<void> {
    const offer = await this.offerService.findById(req.params.offerId);

    if (!offer) {
      throw new NotFoundError(`Offer ${req.params.offerId} not found`);
    }

    this.ok(res, mapToResponse(OfferRdo, offer));
  }

  public async updateOffer(req: Request<OfferParams, unknown, UpdateOfferDto>, res: Response): Promise<void> {
    const updatedOffer = await this.offerService.updateById(req.params.offerId, req.body);

    if (!updatedOffer) {
      throw new NotFoundError(`Offer ${req.params.offerId} not found`);
    }

    this.ok(res, mapToResponse(OfferRdo, updatedOffer));
  }

  public async deleteOffer(req: Request<OfferParams>, res: Response): Promise<void> {
    const deletedOffer = await this.offerService.deleteById(req.params.offerId);

    if (!deletedOffer) {
      throw new NotFoundError(`Offer ${req.params.offerId} not found`);
    }

    this.noContent(res);
  }
}
