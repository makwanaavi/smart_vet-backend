import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';
import { InputType, Field, ArgsType, Float } from '@nestjs/graphql';
import { PhoneNumberObjectV1 } from './signup.input';

@InputType()
@ArgsType()
export class LoginInput {
  @Field()
  @IsNotEmpty()
  @MinLength(8)
  password: string;
  @Field()
  @IsEmail()
  @IsNotEmpty()
  email?: string;
}

@InputType()
@ArgsType()
export class Input {
  @Field()
  @IsNotEmpty()
  data: string;
}

@InputType()
@ArgsType()
export class forgetPasswordDto {
  @Field()
  @IsNotEmpty()
  email: string;
}

@InputType()
@ArgsType()
export class DeleteAccountDto {
  @Field()
  @IsNotEmpty()
  password: string;
  @Field({ nullable: true })
  other?: string;
  @Field()
  @IsNotEmpty()
  deleteOptionId: number;
  @Field({ nullable: true })
  userId?: number;
}

@InputType()
@ArgsType()
export class InvoiceDto {
  @Field()
  @IsNotEmpty()
  id: string;
}

@InputType()
@ArgsType()
export class ConvertDemoToRealDto {
  @Field()
  @IsNotEmpty()
  firstName: string;
  @Field()
  @IsNotEmpty()
  lastName: string;
  @Field()
  @IsNotEmpty()
  userId: number;
  @Field()
  @IsNotEmpty()
  phoneNumber: PhoneNumberObjectV1;
}

@InputType()
@ArgsType()
export class SendOtpForPromotionUserLogin {
  @Field(() => Float)
  @IsNotEmpty()
  phoneNumber: number;
  @Field()
  @IsNotEmpty()
  countryCode: string;
  @Field()
  @IsNotEmpty()
  userBusinessId: number;
}

@InputType()
@ArgsType()
export class VerifyOtpForPromotionUserLogin {
  @Field(() => Float)
  @IsNotEmpty()
  phoneNumber: number;
  @Field()
  @IsNotEmpty()
  countryCode: string;
  @Field()
  @IsNotEmpty()
  verificationCode: number;
  @Field()
  @IsNotEmpty()
  userBusinessId: number;
}

@InputType()
@ArgsType()
export class DeleteAccountByUserDto {
  @Field()
  @IsNotEmpty()
  deleteOptionId: number;
  @Field({ nullable: true })
  other: string;
}

@InputType()
@ArgsType()
export class VerifyOtpForDeleteAccountDto {
  @Field()
  @IsNotEmpty()
  otp: number;
}

@InputType()
@ArgsType()
export class signupAgentDto {
  @Field()
  @IsNotEmpty()
  firstName: string;
  @Field()
  @IsNotEmpty()
  lastName: string;
  @Field()
  @IsNotEmpty()
  agencyName: string;
  @Field({ nullable: true })
  agencyUrl: string;
  @Field()
  @IsNotEmpty()
  phoneNumber: PhoneNumberObjectV1;
  @Field()
  @IsNotEmpty()
  agencyAddress: string;
  @Field()
  @IsNotEmpty()
  email: string;
  @Field()
  @IsOptional()
  countryId?: number;
}
