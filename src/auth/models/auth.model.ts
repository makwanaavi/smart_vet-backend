import { Field, ObjectType } from '@nestjs/graphql';
import {
  RoleData,
  User,
  User1,
  UserType,
} from '../../api/users/models/user.model';
import { CommonResponse } from '../../common/utils/common.response';
import { GraphQLJWT } from 'graphql-scalars';

@ObjectType()
class UserBusinessReviewPlatformsModel {
  @Field({ nullable: true })
  id: number;
  @Field({ nullable: true })
  reviewPlatformId: number;
  @Field({ nullable: true })
  userBusinessId: number;
  @Field({ nullable: true })
  isActive: boolean;
  @Field({ nullable: true })
  url: string;
  @Field({ nullable: true })
  placeId: string;
  @Field({ nullable: true })
  businessPlatformName: string;
}

@ObjectType()
class Business extends User {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  website?: string;

  @Field({ nullable: true })
  businessTypeId: number;

  @Field({ nullable: true })
  userId: number;

  @Field({ nullable: true })
  businessQRId: string;

  @Field({ nullable: true })
  profileURL: string;

  @Field({ nullable: true })
  reviewPlatformId: number;

  @Field(() => [UserBusinessReviewPlatformsModel], { nullable: true })
  user_business_review_platforms: UserBusinessReviewPlatformsModel[];
}

@ObjectType()
export class Auth {
  @Field({ nullable: true })
  status?: number;

  @Field({ nullable: true })
  error?: string;

  @Field({ nullable: true })
  message?: string;

  @Field(() => GraphQLJWT, { description: 'JWT access token' })
  accessToken?: string;

  @Field(() => GraphQLJWT, { description: 'JWT refresh token' })
  refreshToken?: string;

  @Field()
  user?: User1;
}

@ObjectType()
export class UserTokenData extends CommonResponse {
  @Field({ nullable: true })
  data: UserType;
}

@ObjectType()
export class PromotionUserAuth {
  @Field({ nullable: true })
  status?: number;

  @Field({ nullable: true })
  error?: string;

  @Field({ nullable: true })
  message?: string;

  @Field(() => GraphQLJWT, { description: 'JWT access token' })
  accessToken?: string;

  @Field(() => GraphQLJWT, { description: 'JWT refresh token' })
  refreshToken?: string;

  @Field()
  fullName?: string;

  @Field()
  id?: number;

  @Field()
  email?: string;

  @Field()
  phoneNumber?: number;

  @Field(() => RoleData, { nullable: true })
  roles?: RoleData;
}
@ObjectType()
export class CommonEncryptedData {
  @Field({ nullable: true })
  data: string;

  @Field({ nullable: true })
  status?: number;

  @Field({ nullable: true })
  error?: string;

  @Field({ nullable: true })
  message?: string;
}
