import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { OfferService } from './offer-service.interface.js';
import { OfferPreviewRdo } from './rdo/offer-preview.rdo.js';
import { BadRequestError, Controller, HttpMethod } from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import { City, Component } from '../../types/index.js';
import { mapToResponse } from '../../helpers/index.js';

type CityParams = {
  city: string;
};

function isCity(value: string): value is City {
  return (Object.values(City) as string[]).includes(value);
}

// Ресурсы, привязанные к городу: премиальные предложения (ТЗ 5.12)
@injectable()
export class CityController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.OfferService) private readonly offerService: OfferService,
  ) {
    super(logger);

    this.addRoute({ path: '/:city/premium', method: HttpMethod.Get, handler: this.getPremiumOffers });
  }

  public async getPremiumOffers(req: Request<CityParams>, res: Response): Promise<void> {
    const { city } = req.params;

    if (!isCity(city)) {
      throw new BadRequestError(`Unknown city «${city}». Available: ${Object.values(City).join(', ')}`);
    }

    const offers = await this.offerService.findPremiumByCity(city);
    this.ok(res, mapToResponse(OfferPreviewRdo, offers));
  }
}
