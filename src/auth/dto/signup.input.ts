import {
  IsEmail,
  IsNotEmpty,
  IsNotEmptyObject,
  MinLength,
} from 'class-validator';
import { InputType, Field, ObjectType, ArgsType, Float } from '@nestjs/graphql';

@InputType()
export class SocialLogInSignUpInput {
  @Field()
  @IsNotEmpty()
  socialId: string;
  @Field()
  socialType: number;
  @Field()
  countryCode?: number;
  @Field({ nullable: true })
  deviceId?: string;
  @Field()
  @IsNotEmpty()
  firstName: string;
  @Field()
  @IsNotEmpty()
  lastName: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  registerFrom?: string;
}

@InputType()
export class PhoneNumberObject {
  @Field({ nullable: true })
  @IsNotEmpty()
  phoneNumber: string;
  @Field({ nullable: true })
  isoCode?: string;
  @Field({ nullable: true })
  countryCode: string;
}

@InputType()
@ArgsType()
export class PhoneNumberObjectV1 {
  @Field(() => Float, { nullable: true })
  phoneNumber: number;
  @Field({ nullable: true })
  isoCode?: string;
  @Field({ nullable: true })
  countryCode: string;
}

@InputType()
@ObjectType()
@ArgsType()
export class CommonInput {
  @Field({ nullable: true })
  firstname?: string;

  @Field({ nullable: true })
  lastname?: string;

  @Field()
  @IsEmail()
  email: string;
}

@InputType()
@ArgsType()
export class SignupInput extends CommonInput {
  @Field()
  tenantId?: number;

  @Field()
  timezone?: string;

  @Field()
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}

@InputType()
export class SocialLogInSignUpV3Input {
  @Field()
  @IsNotEmpty()
  socialId: string;
  @Field()
  socialType: number;
  @Field()
  countryCode?: number;
  @Field({ nullable: true })
  deviceId?: string;
  @Field()
  firstName: string;

  @Field({ nullable: true })
  lastName?: string;
  @Field({ nullable: true })
  fullName?: string;

  @Field({ nullable: true })
  profile?: string;

  @Field({ nullable: true })
  e?: string;
  @Field({ nullable: true })
  registerFrom?: string;
}

@InputType()
@ArgsType()
export class SendOTPOnEmailInput {
  @IsEmail()
  @Field()
  email: string;
}
@InputType()
@ArgsType()
export class SignupSalesInput {
  @Field()
  @IsEmail()
  e: string;

  @Field()
  @IsNotEmpty()
  @MinLength(8)
  p: string;

  @Field()
  @IsNotEmpty()
  firstName: string;

  @Field({ nullable: true })
  middleName?: string;

  @Field()
  @IsNotEmpty()
  lastName: string;

  @Field({ nullable: true })
  timeZone?: string;

  @Field({ nullable: true })
  phoneNumber?: PhoneNumberObjectV1;

  @Field({ nullable: true })
  address?: string;

  @Field({ nullable: true })
  address2?: string;

  @Field({ nullable: true })
  zipCode?: number;

  @Field({ nullable: true })
  countryId?: number;

  @Field({ nullable: true })
  stateId?: number;

  @Field({ nullable: true })
  city?: string;

  @Field({ nullable: true })
  salesId?: string;
}

@InputType()
@ArgsType()
export class SendOTPOnPhoneNumberForLoginInput {
  @Field({ defaultValue: 'web' })
  callFrom: string;
}

@InputType()
@ArgsType()
export class WhatsAppPhoneNumberObject {
  @Field(() => Float)
  @IsNotEmpty()
  phoneNumber: number;

  @IsNotEmpty()
  @Field()
  isoCode: string;

  @IsNotEmpty()
  @Field()
  countryCode: string;
}
@InputType()
@ArgsType()
export class WhatsAppSignUpAndLoginInput {
  @IsNotEmptyObject()
  @Field()
  phoneNumber?: WhatsAppPhoneNumberObject;
}

@InputType()
@ArgsType()
export class WhatsAppVerifyInput {
  @IsNotEmptyObject()
  @Field(() => Float)
  phoneNumber: number;

  @IsNotEmpty()
  @Field()
  token: number;

  @Field({ nullable: true })
  firstName: string;

  @Field({ nullable: true })
  lastName: string;

  @Field({ nullable: true })
  isPersonalDetailsFilled: boolean;

  @Field({ nullable: true })
  userPackageId: number;

  @Field({ nullable: true })
  countryId: number;

  @Field({ nullable: true })
  timeZone: string;
}
