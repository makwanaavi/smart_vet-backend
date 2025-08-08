import { ObjectType, Field, Int } from '@nestjs/graphql';
import GraphQLJSON from 'graphql-type-json';
import { CommonResponse } from '../../../common/utils/common.response';

@ObjectType()
export class CouponsData {
  @Field({ nullable: true })
  id: string;
  @Field({ nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  code: string;
  @Field({ nullable: true })
  uses: string;
  @Field({ nullable: true })
  is_featured: boolean;
  @Field({ nullable: true })
  is_enabled: boolean;
  @Field({ nullable: true })
  has_unlimited_client_uses: boolean;
  @Field({ nullable: true })
  amount_off: number;
  @Field({ nullable: true })
  percent_off: number;
  @Field({ nullable: true })
  starts_at: Date;
  @Field({ nullable: true })
  expires_at: Date;
  @Field({ nullable: true })
  created_at: Date;
  @Field({ nullable: true })
  updated_at: Date;
  @Field({ nullable: true })
  deleted_at: Date;
}

@ObjectType()
export class Coupons extends CommonResponse {
  @Field(() => [CouponsData], { nullable: true })
  data: CouponsData[];
  @Field({ nullable: true })
  totalCount: number;
}

@ObjectType()
export class AnaliticsData {
  @Field({ nullable: true })
  id: number;
  @Field({ nullable: true })
  google_analytics_id: string;
  @Field({ nullable: true })
  facebook_analytics_id: string;
  @Field({ nullable: true })
  created_at: Date;
}

@ObjectType()
export class Analitics extends CommonResponse {
  @Field({ nullable: true })
  data: AnaliticsData;
}

@ObjectType()
export class SocialMediaData {
  @Field({ nullable: true })
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  meta: any;
  @Field({ nullable: true })
  created_at: Date;
}

@ObjectType()
export class SocialMedia extends CommonResponse {
  @Field({ nullable: true })
  data: SocialMediaData;
}
