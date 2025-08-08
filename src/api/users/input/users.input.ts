import { ArgsType, Field, Float, InputType } from '@nestjs/graphql';
import { IsEmail, isNotEmpty, IsNotEmpty } from 'class-validator';
import { OrderDirection } from '../../../common/order/order-direction';
import { Pagination } from '../../../common/dto/pagination.model';
import { BusinessRolesMappingStatus } from '../../../common/decorators/common-status-enum';
import { PhoneNumberObject } from '../../../auth/dto/signup.input';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

@InputType()
@ArgsType()
export class CheckEmailInput {
  @Field()
  email: string;
}
@InputType()
@ArgsType()
export class CheckPhoneNumberInput {
  @Field(() => Float, { nullable: true })
  @IsNotEmpty()
  phoneNumber: number;
}

@InputType()
@ArgsType()
export class PhoneNumber {
  @Field()
  countryCode?: number;
  @Field()
  phoneNumber?: string;
  @Field()
  isoCode?: string;
}
@InputType()
@ArgsType()
export class EditProfileInput {
  @Field()
  firstName?: string;
  @Field()
  lastName?: string;
  @Field()
  middleName?: string;
  @Field()
  address?: string;
  @Field()
  addressTwo?: string;
  @Field()
  city?: string;
  @Field()
  phoneNumber?: PhoneNumberObject;
  @Field()
  countryId?: number;
  @Field()
  stateId?: number;
  @Field()
  zipCode?: number;
  @Field({ nullable: true })
  userId?: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  salesId?: string;
  @Field({ nullable: true })
  profileUrl?: string;
  @Field({ nullable: true })
  removeEmail?: boolean;
}

@InputType()
@ArgsType()
export class DefaultReviewPlatform {
  @Field()
  @IsNotEmpty()
  businessId: number;
  @Field()
  @IsNotEmpty()
  defaultPlatformId: number;
}
@InputType()
@ArgsType()
export class ChangeProfileDto {
  @Field()
  isRemove: boolean;
}

@InputType()
@ArgsType()
export class AllUsers extends Pagination {
  @Field({ nullable: true })
  searchText?: string;
  @Field({ nullable: true })
  sortBy?: string;
  @Field(() => OrderDirection, { nullable: true })
  sortOrder?: string;
  @Field({ nullable: true })
  isActive?: boolean;
  @Field({ nullable: true })
  userStatusId?: number[];
  @Field({ nullable: true })
  countryId?: number[];
  @Field({ nullable: true })
  packageTypeId?: number[];
  @Field({ nullable: true })
  subscriptionCondition?: string[];
  @Field({ nullable: true })
  subscriptionPeriod?: string[];
}

@InputType()
@ArgsType()
export class UserDetailsDto {
  @Field()
  @IsNotEmpty()
  userId: string;
}

@InputType()
@ArgsType()
export class UsersDetailsDto {
  @Field()
  @IsNotEmpty()
  userId: string;
}

@InputType()
@ArgsType()
export class AcceptAndDeleteInvitationDto {
  @Field(() => BusinessRolesMappingStatus)
  @IsNotEmpty()
  status: BusinessRolesMappingStatus;
  @Field()
  @IsNotEmpty()
  userBusinessRoleMappingId: number;
  @Field()
  @IsNotEmpty()
  notificationId: number;
}

@InputType()
@ArgsType()
export class CheckUserNameInput {
  @Field()
  userName: string;
}

@InputType()
@ArgsType()
export class UserInvitationValidationDto {
  @Field()
  @IsNotEmpty()
  packageId: number;
}

@InputType()
@ArgsType()
export class UpdateDefaultCountryArg {
  @Field()
  @IsNotEmpty()
  countryId: number;
  @IsNotEmpty()
  userId: string;
}
@InputType()
@ArgsType()
export class UpdatePromotionUserDetails {
  @Field({ nullable: true })
  email: string;
  @Field()
  @IsNotEmpty()
  fullName: string;
}

@InputType()
@ArgsType()
export class GetUserDetailsBaseOnUserId {
  @Field()
  @IsNotEmpty()
  userId: string;
}

@InputType()
@ArgsType()
export class EditAgentProfileArgs {
  @Field({ nullable: true })
  userId?: string;
  @Field({ nullable: true })
  firstName?: string;
  @Field({ nullable: true })
  middleName?: string;
  @Field({ nullable: true })
  lastName?: string;
  @Field({ nullable: true })
  agencyName?: string;
  @Field({ nullable: true })
  agencyUrl?: string;
  @Field({ nullable: true })
  agencyAddress?: string;
  @Field(() => GraphQLUpload, {
    description: 'data',
    name: 'profileImage',
    nullable: true,
  })
  profileImage?: FileUpload;

  @Field({ nullable: true })
  isProfileRemove: boolean;
}
@InputType()
@ArgsType()
export class ActiveInactiveClientByAgentDto {
  @Field()
  @IsNotEmpty()
  clientUserId: number;
  @Field()
  @IsNotEmpty()
  isActive: boolean;
}

@InputType()
@ArgsType()
export class CheckUserIdInput {
  @Field()
  id: number;
}

@InputType()
@ArgsType()
export class ResetPasswordDto {
  @Field()
  @IsNotEmpty()
  newPassword: string;
}
