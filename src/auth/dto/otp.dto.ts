import { ArgsType, Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty } from 'class-validator';

@InputType()
@ArgsType()
export class VerifyOTPInput {
  @IsEmail()
  @Field()
  email: string;

  @Field()
  @IsNotEmpty()
  otp: number;
}
