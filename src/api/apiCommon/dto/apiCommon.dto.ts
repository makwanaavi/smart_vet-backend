import {
  ArgsType,
  Field,
  Float,
  InputType,
  Int,
  registerEnumType,
} from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';
import { Pagination } from '../../../common/dto/pagination.model';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { PhoneNumberObjectV1 } from '../../../auth/dto/signup.input';
import { OrderDirection } from 'src/common/order/order-direction';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
@ArgsType()
export class TokenInput {
  @Field()
  @IsNotEmpty()
  fcmToken: string;
}

@InputType()
@ArgsType()
export class LogoutDto {
  @Field()
  @IsNotEmpty()
  isRemove: boolean;
}

@InputType()
@ArgsType()
export class SentimentBarCharDataDto {
  @Field()
  @IsNotEmpty()
  businessId: number;
  @Field({ nullable: true })
  reviewPlatformId?: number;
  @Field()
  type: string;
}

@InputType()
@ArgsType()
export class UserProfileInput {
  @Field()
  id?: number;
  @Field()
  firstName?: string;
  @Field()
  lastName?: string;
  @Field()
  middleName?: string;
  @Field()
  email?: string;
}
