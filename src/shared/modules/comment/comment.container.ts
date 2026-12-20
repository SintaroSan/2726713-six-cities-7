import { types } from '@typegoose/typegoose';
import { ContainerModule } from 'inversify';
import { CommentService } from './comment-service.interface.js';
import { DefaultCommentService } from './default-comment.service.js';
import { CommentEntity, CommentModel } from './comment.entity.js';
import { CommentController } from './comment.controller.js';
import { HttpController } from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';

export function createCommentContainer(): ContainerModule {
  return new ContainerModule((bind) => {
    bind<CommentService>(Component.CommentService).to(DefaultCommentService).inSingletonScope();
    bind<types.ModelType<CommentEntity>>(Component.CommentModel).toConstantValue(CommentModel);
    bind<HttpController>(Component.CommentController).to(CommentController).inSingletonScope();
  });
}
