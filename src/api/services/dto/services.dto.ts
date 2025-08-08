import { InputType, Field, Int, ObjectType, ArgsType } from '@nestjs/graphql';
import GraphQLJSON from 'graphql-type-json';
import { IsNotEmpty, IsOptional } from 'class-validator';

@InputType()
@ArgsType()
export class GetServicesInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class GetServicesCategoryInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class AddServiceCategoryInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsNotEmpty()
  description: string;
}

@InputType()
@ArgsType()
export class updateServicesCategoryInput {
  @Field()
  @IsNotEmpty()
  id: string;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsNotEmpty()
  description: string;
}

@InputType()
@ArgsType()
export class AddServiceInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsNotEmpty()
  description: string;
  @Field()
  @IsOptional()
  via: string;
  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  features?: any;
  @Field()
  @IsOptional()
  ammount: number;
  @Field()
  @IsOptional()
  taxPecent: number;
  @Field()
  @IsOptional()
  userTaxRate: boolean;
  @Field()
  @IsOptional()
  unit: number;
  @Field()
  @IsOptional()
  unitBufferAfter: number;
  @Field()
  @IsOptional()
  unitBufferBefore: number;
  @Field()
  @IsOptional()
  metric: string;
  @Field()
  @IsOptional()
  isByAppointment: boolean;
  @Field()
  @IsOptional()
  isRecorded: boolean;
  @Field()
  @IsOptional()
  isAddressRequired: boolean;
  @Field()
  @IsOptional()
  isPhoneRequired: boolean;
  @Field()
  @IsOptional()
  isMessageRequired: boolean;
  @Field()
  @IsOptional()
  isBillable: boolean;
  @Field()
  @IsOptional()
  isEnabled: boolean;
  @Field()
  @IsOptional()
  isFeatured: boolean;
  @Field()
  @IsOptional()
  hasAllProfessionals: boolean;
  @Field()
  @IsOptional()
  isPublic: boolean;
  @Field()
  @IsOptional()
  isClientCancelable: boolean;
  @Field()
  @IsOptional()
  canClientDownloadRecordings: boolean;
  @Field()
  @IsOptional()
  isOnDemand: boolean;
  @Field()
  @IsOptional()
  onDemandRequestExpiryLimit: number;
  @Field()
  @IsOptional()
  requestOption1: number;
  @Field()
  @IsOptional()
  requestOption2: number;
  @Field()
  @IsOptional()
  requestOption3: number;
  @Field()
  @IsOptional()
  requestOption4: number;
  @Field()
  @IsOptional()
  ordinal: number;
}

@InputType()
@ArgsType()
export class updateServicesInput {
  @Field()
  @IsNotEmpty()
  id: string;
  @Field()
  @IsNotEmpty()
  name: string;
  @Field()
  @IsNotEmpty()
  description: string;
  @Field()
  @IsOptional()
  via: string;
  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  features?: any;
  @Field()
  @IsOptional()
  ammount: number;
  @Field()
  @IsOptional()
  taxPecent: number;
  @Field()
  @IsOptional()
  userTaxRate: boolean;
  @Field()
  @IsOptional()
  unit: number;
  @Field()
  @IsOptional()
  unitBufferAfter: number;
  @Field()
  @IsOptional()
  unitBufferBefore: number;
  @Field()
  @IsOptional()
  metric: string;
  @Field()
  @IsOptional()
  isByAppointment: boolean;
  @Field()
  @IsOptional()
  isRecorded: boolean;
  @Field()
  @IsOptional()
  isAddressRequired: boolean;
  @Field()
  @IsOptional()
  isPhoneRequired: boolean;
  @Field()
  @IsOptional()
  isMessageRequired: boolean;
  @Field()
  @IsOptional()
  isBillable: boolean;
  @Field()
  @IsOptional()
  isEnabled: boolean;
  @Field()
  @IsOptional()
  isFeatured: boolean;
  @Field()
  @IsOptional()
  hasAllProfessionals: boolean;
  @Field()
  @IsOptional()
  isPublic: boolean;
  @Field()
  @IsOptional()
  isClientCancelable: boolean;
  @Field()
  @IsOptional()
  canClientDownloadRecordings: boolean;
  @Field()
  @IsOptional()
  isOnDemand: boolean;
  @Field()
  @IsOptional()
  onDemandRequestExpiryLimit: number;
  @Field()
  @IsOptional()
  requestOption1: number;
  @Field()
  @IsOptional()
  requestOption2: number;
  @Field()
  @IsOptional()
  requestOption3: number;
  @Field()
  @IsOptional()
  requestOption4: number;
  @Field()
  @IsOptional()
  ordinal: number;
}
