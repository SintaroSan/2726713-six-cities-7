import { IsInt, IsString, Length, Max, Min } from 'class-validator';

// text и rating приходят от клиента (ТЗ 3.3). offerId берётся из адреса, authorId — текущий
// пользователь: у них нет правил, поэтому из тела запроса они отбрасываются
export class CreateCommentDto {
  @IsString()
  @Length(5, 1024)
  public text!: string;

  @IsInt()
  @Min(1)
  @Max(5)
  public rating!: number;

  public offerId!: string;
  public authorId!: string;
}
