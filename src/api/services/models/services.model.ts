import GraphQLJSON from 'graphql-type-json';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CommonResponse } from '../../../common/utils/common.response';

@ObjectType()
export class ServicesData {
  @Field()
  id: string;
  @Field(() => Int)
  tenant_id: number;
  @Field()
  name: string;
  @Field()
  via: string;
  @Field()
  description: string;
  @Field(() => GraphQLJSON, { nullable: true })
  features?: any;
  @Field(() => Int)
  amount: number;
  @Field()
  tax_percent: string;
  @Field(() => Int)
  uses_tax_rate_integration: boolean;
  @Field(() => Int)
  unit: number;
  @Field(() => Int)
  unit_buffer_after: number;
  @Field(() => Int)
  unit_buffer_before: number;
  @Field()
  metric: string;
  @Field()
  is_by_appointment: boolean;
  @Field()
  is_recorded: boolean;
  @Field()
  is_address_required: boolean;
  @Field()
  is_phone_required: boolean;
  @Field()
  is_message_required: boolean;
  @Field()
  is_billable: boolean;
  @Field()
  is_enabled: boolean;
  @Field()
  is_featured: boolean;
  @Field()
  has_all_professionals: boolean;
  @Field()
  is_public: boolean;
  @Field()
  is_client_cancelable: boolean;
  @Field()
  can_client_download_recordings: boolean;
  @Field()
  is_on_demand: boolean;
  @Field(() => Int, { nullable: true })
  on_demand_request_expiry_limit?: number;
  @Field(() => Int, { nullable: true })
  request_option_1?: number;
  @Field(() => Int, { nullable: true })
  request_option_2?: number;
  @Field(() => Int, { nullable: true })
  request_option_3?: number;
  @Field(() => Int, { nullable: true })
  request_option_4?: number;
  @Field(() => Int, { nullable: true })
  ordinal?: number;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
  @Field({ nullable: true })
  archived_at?: Date;
}

@ObjectType()
export class Services extends CommonResponse {
  @Field(() => [ServicesData], { nullable: true })
  data: ServicesData[];
}

@ObjectType()
export class ServiceCategoryData {
  @Field({ nullable: true })
  id: string;
  @Field({ nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  description: string;
  @Field({ nullable: true })
  ordinal?: number;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
}

@ObjectType()
export class ServicesCategory extends CommonResponse {
  @Field(() => [ServiceCategoryData], { nullable: true })
  data: ServiceCategoryData[];
}
