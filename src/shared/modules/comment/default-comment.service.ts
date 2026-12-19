import { DocumentType, types } from '@typegoose/typegoose';
import { inject, injectable } from 'inversify';
import { CommentService } from './comment-service.interface.js';
import { CommentEntity } from './comment.entity.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { COMMENTS_LIMIT } from './comment.constant.js';
import { OfferService } from '../offer/offer-service.interface.js';
import { Logger } from '../../libs/logger/index.js';
import { Component } from '../../types/index.js';

@injectable()
export class DefaultCommentService implements CommentService {
  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.CommentModel) private readonly commentModel: types.ModelType<CommentEntity>,
    @inject(Component.OfferService) private readonly offerService: OfferService,
  ) {}

  // Новый комментарий сразу обновляет у предложения количество комментариев и рейтинг
  public async create(dto: CreateCommentDto): Promise<DocumentType<CommentEntity>> {
    const comment = await this.commentModel.create(dto);
    await this.offerService.registerNewComment(dto.offerId, dto.rating);
    this.logger.info(`Comment added to offer ${dto.offerId}, rating ${dto.rating}`);

    return comment.populate('authorId');
  }

  // Последние комментарии: сначала новые (ТЗ 5.6.2, 5.6.3)
  public async findByOfferId(offerId: string): Promise<DocumentType<CommentEntity>[]> {
    return this.commentModel
      .find({ offerId })
      .sort({ createdAt: 'desc' })
      .limit(COMMENTS_LIMIT)
      .populate('authorId')
      .exec();
  }
}
