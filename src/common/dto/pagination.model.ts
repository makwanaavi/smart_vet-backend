import { ArgsType, Field, InputType } from '@nestjs/graphql';

@InputType()
@ArgsType()
export class Pagination {
  @Field({ nullable: true })
  pageNumber?: number;
  @Field({ nullable: true })
  pageSize?: number;
}
