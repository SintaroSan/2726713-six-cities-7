import { DocumentType } from '@typegoose/typegoose';
import { OfferEntity } from './offer.entity.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { City } from '../../types/index.js';

export interface OfferService {
  create(dto: CreateOfferDto): Promise<DocumentType<OfferEntity>>;
  // findById и updateById вызываются после проверки существования (DocumentExistsMiddleware).
  // Если документ всё же пропал, они выбрасывают DocumentNotFoundError (ответ 404)
  findById(offerId: string): Promise<DocumentType<OfferEntity>>;
  find(limit?: number): Promise<DocumentType<OfferEntity>[]>;
  updateById(offerId: string, dto: UpdateOfferDto): Promise<DocumentType<OfferEntity>>;
  deleteById(offerId: string): Promise<DocumentType<OfferEntity> | null>;
  findPremiumByCity(city: City): Promise<DocumentType<OfferEntity>[]>;
  findFavorites(userId: string): Promise<DocumentType<OfferEntity>[]>;
  exists(offerId: string): Promise<boolean>;
  registerNewComment(offerId: string, rating: number): Promise<DocumentType<OfferEntity> | null>;
}
