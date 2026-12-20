import { Expose, Type } from 'class-transformer';
import { UserRdo } from '../../user/rdo/user.rdo.js';

// Комментарий в ответе (ТЗ 3.3, 5.6.4)
export class CommentRdo {
  @Expose()
  public id!: string;

  @Expose()
  public text!: string;

  // Дата публикации — служебное поле createdAt
  @Expose({ name: 'createdAt' })
  public postDate!: Date;

  @Expose()
  public rating!: number;

  @Expose({ name: 'authorId' })
  @Type(() => UserRdo)
  public author!: UserRdo;
}
