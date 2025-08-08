import { IsNotEmpty } from 'class-validator';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class LogoutInput {
  @IsNotEmpty()
  @Field()
  token: string;
}
