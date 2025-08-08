import { InputType, Field, Int, ArgsType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
@ArgsType()
export class GetMessageInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
}
