import { types } from '@typegoose/typegoose';
import { ContainerModule } from 'inversify';
import { OfferService } from './offer-service.interface.js';
import { DefaultOfferService } from './default-offer.service.js';
import { OfferEntity, OfferModel } from './offer.entity.js';
import { OfferController } from './offer.controller.js';
import { CityController } from './city.controller.js';
import { HttpController } from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';

export function createOfferContainer(): ContainerModule {
  return new ContainerModule((bind) => {
    bind<OfferService>(Component.OfferService).to(DefaultOfferService).inSingletonScope();
    bind<types.ModelType<OfferEntity>>(Component.OfferModel).toConstantValue(OfferModel);
    bind<HttpController>(Component.OfferController).to(OfferController).inSingletonScope();
    bind<HttpController>(Component.CityController).to(CityController).inSingletonScope();
  });
}
