import { InputType, Field, Int, ObjectType, ArgsType } from '@nestjs/graphql';
import { CommonResponse } from '../../../common/utils/common.response';
import GraphQLJSON from 'graphql-type-json';

@ObjectType()
export class ClientData {
  @Field({ nullable: true })
  id: string;
  @Field({ nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  user_id: string;
  @Field({ nullable: true })
  address_id?: string;
  @Field({ nullable: true })
  name?: string;
  @Field({ nullable: true })
  first_name: string;
  @Field({ nullable: true })
  last_name?: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  timezone: string;
  @Field({ nullable: true })
  phone_number_country_code?: string;
  @Field({ nullable: true })
  phone_number?: string;
  @Field({ nullable: true })
  id_number: string;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
}

@ObjectType()
export class Client extends CommonResponse {
  @Field(() => [ClientData], { nullable: true })
  data: ClientData[];
  @Field(() => Int, { nullable: true })
  totalCount?: number;
}

@ObjectType()
export class ClientDetailsById extends CommonResponse {
  @Field({ nullable: true })
  data: ClientData;
}

@ObjectType()
export class AddressData {
  @Field({ nullable: true })
  id: string;
  @Field(() => Int, { nullable: true })
  tenant_id: number;
  @Field(() => Int, { nullable: true })
  addressable_id?: number;
  @Field({ nullable: true })
  addressable_type?: string;
  @Field({ nullable: true })
  address_line_1?: string;
  @Field({ nullable: true })
  address_line_2?: string;
  @Field({ nullable: true })
  address_line_3?: string;
  @Field({ nullable: true })
  address_line_4?: string;
  @Field({ nullable: true })
  locality?: string;
  @Field({ nullable: true })
  province?: string;
  @Field({ nullable: true })
  province_full?: string;
  @Field({ nullable: true })
  postal_code?: string;
  @Field({ nullable: true })
  country?: string;
  @Field({ nullable: true })
  country_full?: string;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
}

@ObjectType()
export class Address extends CommonResponse {
  @Field({ nullable: true })
  data: AddressData;
}

@ObjectType()
export class ProfessionalData {
  @Field({ nullable: true })
  id: string;
  @Field(() => Int, { nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  user_id?: string;
  @Field({ nullable: true })
  clinic_id?: string;
  @Field(() => Int, { nullable: true })
  pims_id?: number;
  @Field({ nullable: true })
  employee_license_number?: string;
  @Field({ nullable: true })
  name?: string;
  @Field({ nullable: true })
  first_name: string;
  @Field({ nullable: true })
  last_name?: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  position?: string;
  @Field({ nullable: true })
  biography?: string;
  @Field({ nullable: true })
  phone_number_country_code?: string;
  @Field({ nullable: true })
  phone_number?: string;
  @Field({ nullable: true })
  bridge_phone_number?: string;
  @Field({ nullable: true })
  invite_token?: string;
  @Field(() => Int)
  has_admin_notifications: number;
  @Field({ nullable: true })
  invited_at?: Date;
  @Field({ nullable: true })
  accepted_at?: Date;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
  @Field({ nullable: true })
  stripe_account_id?: string;
  @Field({ nullable: true })
  stripe_account_status?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  google_calendar_credentials?: any;
  @Field(() => Int)
  google_calendar_enabled: number;
  @Field(() => Int)
  is_featured: number;
}

@ObjectType()
export class Professional extends CommonResponse {
  @Field({ nullable: true })
  data: ProfessionalData;
}

@ObjectType()
export class ClinicData {
  @Field({ nullable: true })
  id: string;
  @Field({ nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  address_id?: string;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  phone_number_country_code?: string;
  @Field({ nullable: true })
  phone_number?: string;
  @Field({ nullable: true })
  is_featured: number;
  @Field({ nullable: true })
  is_taxable: number;
  @Field({ nullable: true })
  stripe_account_id?: string;
  @Field({ nullable: true })
  stripe_account_status?: string;
  @Field({ nullable: true })
  platform_fee_percent: number;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
}

@ObjectType()
export class Clinic extends CommonResponse {
  @Field(() => [ClinicData], { nullable: true })
  data: ClinicData[];
}

@ObjectType()
export class StatusResData {
  @Field({ nullable: true })
  id: string;
}

@ObjectType()
export class StatusData extends CommonResponse {
  @Field({ nullable: true })
  data: StatusResData;
}
