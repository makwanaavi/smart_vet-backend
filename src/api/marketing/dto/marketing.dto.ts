import { InputType, Field, Int, ObjectType, ArgsType } from '@nestjs/graphql';
import GraphQLJSON from 'graphql-type-json';
import { IsNotEmpty, IsOptional } from 'class-validator';

@InputType()
@ArgsType()
export class GetCouponInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
  @Field(() => Int)
  @IsNotEmpty()
  pageSize: number;
  @Field(() => Int)
  @IsNotEmpty()
  pageNumber: number;
  @Field()
  @IsNotEmpty()
  sortBy: string;
  @Field()
  @IsNotEmpty()
  sortOrder: string;
}

@InputType()
@ArgsType()
export class AddCouponsInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsNotEmpty()
  code: string;
  @Field()
  @IsNotEmpty()
  uses: string;
  @Field()
  @IsOptional()
  isFeatured: boolean;
  @Field()
  @IsOptional()
  isEnabled: boolean;
  @Field()
  @IsOptional()
  hasUnlimitedClientUses: boolean;
  @Field()
  @IsOptional()
  amountOff: number;
  @Field()
  @IsOptional()
  percentOff: number;
  @Field()
  @IsOptional()
  expiresAt: Date;
}

@InputType()
@ArgsType()
export class updateCouponsInput {
  @Field()
  @IsNotEmpty()
  id: string;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsOptional()
  isFeatured: boolean;
  @Field()
  @IsOptional()
  isEnabled: boolean;
  @Field()
  @IsOptional()
  hasUnlimitedClientUses: boolean;
}

@InputType()
@ArgsType()
export class GetAnaliticsInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class AddAnaliticsInput {
  @Field()
  @IsNotEmpty()
  id: number;
  @Field()
  @IsNotEmpty()
  googleAnanicsId: string;
  @Field()
  @IsOptional()
  facebookAnaliticsId: string;
}

@InputType()
@ArgsType()
export class AddSocialMediaInput {
  @Field()
  @IsNotEmpty()
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  @IsNotEmpty()
  socialData: any;
}
