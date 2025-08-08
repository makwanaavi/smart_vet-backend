import { InputType, Field, Int, ObjectType, ArgsType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional } from 'class-validator';

@InputType()
@ArgsType()
export class GetClientInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
  @Field()
  @IsNotEmpty()
  isDeleted: boolean;
  @Field()
  @IsNotEmpty()
  pageNumber: number;
  @Field()
  @IsNotEmpty()
  pageSize: number;
}

@InputType()
@ArgsType()
export class GetClientDetailsInput {
  @Field()
  @IsNotEmpty()
  id: string;
}

@InputType()
@ArgsType()
export class GetAddressInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class GetProfessionalInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class GetClinicInput {
  @Field(() => Int)
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class AddClientInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
  @Field({ nullable: true })
  @IsOptional()
  userId?: string;
  @Field({ nullable: true })
  @IsOptional()
  addressId?: string;
  @Field()
  @IsNotEmpty()
  firstName: string;
  @Field()
  @IsNotEmpty()
  lastName: string;
  @Field()
  @IsNotEmpty()
  email: string;
  @Field()
  @IsNotEmpty()
  timezone: string;
  @Field({ nullable: true })
  @IsOptional()
  phoneNumberCountryCode?: string;
  @Field({ nullable: true })
  @IsOptional()
  phoneNumber?: string;
}

@InputType()
@ArgsType()
export class UpdateClientInput {
  @Field()
  @IsNotEmpty()
  id: string;
  @Field()
  @IsNotEmpty()
  firstName: string;
  @Field()
  @IsNotEmpty()
  lastName: string;
  @Field()
  @IsNotEmpty()
  email: string;
  @Field()
  @IsNotEmpty()
  timezone: string;
  @Field({ nullable: true })
  @IsOptional()
  phoneNumberCountryCode?: string;
  @Field({ nullable: true })
  @IsOptional()
  phoneNumber?: string;
  @Field({ nullable: true })
  @IsOptional()
  idNumber?: string;
}

@InputType()
@ArgsType()
export class updateStatusInput {
  @Field()
  @IsNotEmpty()
  userId: string;
  @Field()
  @IsNotEmpty()
  status: boolean;
}
