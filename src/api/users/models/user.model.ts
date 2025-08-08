import { ObjectType, Field, InputType, Float, Int } from '@nestjs/graphql';
import GraphQLJSON from 'graphql-type-json';
import { CommonResponse } from '../../../common/utils/common.response';
import {
  BaseModel,
  BaseModel1,
  UserBaseModel,
} from '../../../common/models/base.model';

@InputType('UpdateProfileUserTypeData')
@ObjectType('UserUserTypeData')
export class UserTypeData {
  @Field({ nullable: true })
  id?: number;
  @Field()
  name: string;
}

@ObjectType('UserCellphone')
class Cellphone {
  @Field({ nullable: true })
  isoCode?: string;
  @Field({ nullable: true })
  phoneNumber?: number;
  @Field({ nullable: true })
  countryCode?: string;
}

@ObjectType('UserCellphoneV3')
class CellphoneV3 {
  @Field({ nullable: true })
  isoCode?: string;
  @Field(() => Float, { nullable: true })
  phoneNumber?: number;
  @Field({ nullable: true })
  countryCode?: string;
}

@ObjectType()
export class Countries {
  @Field({ nullable: true })
  name?: string;
  @Field({ nullable: true })
  id?: number;
  @Field({ nullable: true })
  countryCode?: number;
  @Field({ nullable: true })
  isoCode?: string;
  @Field({ nullable: true })
  currency?: string;
  @Field({ nullable: true })
  symbol?: string;
}
@ObjectType()
export class RoleData {
  @Field({ nullable: true })
  type?: string;
  @Field({ nullable: true })
  id?: number;
}

@ObjectType()
export class User1 extends BaseModel1 {
  @Field()
  id?: string;
  @Field({ nullable: true })
  userType?: string;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  firstName?: string;
  @Field({ nullable: true })
  lastName?: string;
  @Field({ nullable: true })
  fullName?: string;
  @Field({ nullable: true })
  deviceId?: string;
  @Field({ nullable: true })
  accessToken?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  roles: any;
  @Field({ nullable: true })
  tenantId: number;
}

@ObjectType()
export class usersData extends UserBaseModel {
  @Field({ nullable: true })
  id: string;
  @Field({ nullable: true })
  email: string;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  first_name: string;
  @Field({ nullable: true })
  last_name: string;
  @Field({ nullable: true })
  confirmation_token: string;
  @Field({ nullable: true })
  confirmed_at: Date;
  @Field({ nullable: true })
  timezone: string;
  @Field({ nullable: true })
  has_sms_notifications: boolean;
  @Field({ nullable: true })
  mute_notifications_until: Date;
  @Field({ nullable: true })
  remember_token: string;
  @Field({ nullable: true })
  last_login: Date;
  @Field({ nullable: true })
  features: number;
  @Field({ nullable: true })
  created_at: Date;
  @Field({ nullable: true })
  updated_at: Date;
  @Field({ nullable: true })
  deleted_at: Date;
  @Field({ nullable: true })
  is_professional: boolean;
  @Field({ nullable: true })
  is_admin: boolean;
  @Field({ nullable: true })
  is_owner: boolean;
}

@ObjectType()
export class verifyData extends UserBaseModel {
  @Field({ nullable: true })
  id?: string;
}

@ObjectType('User')
export class User {
  @Field()
  id: string;

  @Field()
  tenant_id?: number;

  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  first_name?: string;

  @Field({ nullable: true })
  last_name?: string;

  @Field()
  email?: string;

  @Field()
  password?: string;

  @Field({ nullable: true })
  confirmation_token?: string;

  @Field({ nullable: true })
  confirmed_at?: Date;

  @Field({ defaultValue: 'America/Toronto' })
  timezone?: string;

  @Field({ defaultValue: 0 })
  has_sms_notifications?: number;

  @Field({ nullable: true })
  mute_notifications_until?: Date;

  @Field({ nullable: true })
  remember_token?: string;

  @Field({ nullable: true })
  last_login?: Date;

  @Field({ defaultValue: 0 })
  features?: number;

  @Field({ nullable: true })
  created_at?: Date;

  @Field({ nullable: true })
  updated_at?: Date;

  @Field({ nullable: true })
  deleted_at?: Date;

  @Field({ defaultValue: 0 })
  is_professional?: number;

  @Field({ defaultValue: 0 })
  is_admin?: number;

  @Field({ defaultValue: 0 })
  is_owner?: number;

  @Field({ nullable: true })
  deviceId?: string;
}

@ObjectType()
export class UserType extends User {
  @Field(() => UserTypeData, { nullable: true })
  s2_user_type: UserTypeData;
  @Field()
  token: string;
}
@ObjectType()
export class CheckEmailUserName extends CommonResponse {
  @Field({ nullable: true })
  available: boolean;
  @Field(() => RoleData, { nullable: true })
  roles?: RoleData;
}

@ObjectType()
export class ProfileModel extends CommonResponse {
  @Field({ nullable: true })
  data: User;
}

@ObjectType()
class ProfileURLData {
  @Field({ nullable: true })
  profileUrl: string;
}
@ObjectType()
export class UpdateProfileModel extends CommonResponse {
  @Field(() => ProfileURLData, { nullable: true })
  data: ProfileURLData;
}

@ObjectType()
class CountryData {
  @Field({ nullable: true })
  currency: string;
}
@ObjectType()
export class UserPackageSubscription {
  @Field({ nullable: true })
  id: number;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  amount: number;
  @Field({ nullable: true })
  packageInterval: string;
  @Field(() => CountryData, { nullable: true })
  countries: CountryData;
  @Field({ nullable: true })
  userValidation: string;
  @Field({ nullable: true })
  comboPlanName: string[];
}
@ObjectType()
class packages {
  @Field({ nullable: true })
  packages: UserPackageSubscription;
  @Field({ defaultValue: false })
  isFreeTrial: boolean;
  @Field({ nullable: true })
  expireDate: Date;
}
@ObjectType()
class UsersData extends User {
  @Field(() => [UserPackageSubscription], { nullable: true })
  user_businesses: UserPackageSubscription[];
  @Field(() => [packages], { nullable: true })
  user_package_subscription: packages[];
  @Field({ defaultValue: 0 })
  businessCount: number;
}
@ObjectType()
export class UsersDataModel extends CommonResponse {
  @Field(() => [UsersData], { nullable: true })
  data: UsersData[];
  @Field({ defaultValue: 0 })
  totalCount: number;
}

@ObjectType()
export class UserDetails extends CommonResponse {
  @Field({ nullable: true })
  data: User;
}

@ObjectType()
export class verifyDetails extends CommonResponse {
  @Field({ nullable: true })
  data: verifyData;
}

@ObjectType()
export class UsersDetails extends CommonResponse {
  @Field({ nullable: true })
  data: usersData;
}

@ObjectType()
class ExpirePlanData {
  @Field({ nullable: true })
  isExpired: boolean;
  @Field({ nullable: true })
  packageId: number;
  @Field({ nullable: true })
  name: string;
  @Field({ nullable: true })
  currency: string;
  @Field({ nullable: true })
  amount: number;
  @Field({ nullable: true })
  userValidation: string;
}
@ObjectType()
export class ExpirePlanModel extends CommonResponse {
  @Field({ nullable: true })
  data: ExpirePlanData;
}
@ObjectType()
class GetUserDemoSettingData {
  @Field({ defaultValue: false })
  convertedRealAccount: boolean;
  @Field({ defaultValue: false })
  activatePremiumAccount: boolean;
  @Field({ defaultValue: false })
  salesPersonVisited: boolean;
}
@ObjectType()
export class GetUserDemoSettingModel extends CommonResponse {
  @Field({ nullable: true })
  data: GetUserDemoSettingData;
}
@ObjectType()
class DeleteAccountModelList {
  @Field()
  id: number;
  @Field()
  reason: string;
}
@ObjectType()
export class DeleteAccountModel extends CommonResponse {
  @Field(() => [DeleteAccountModelList], { nullable: true })
  data: DeleteAccountModelList[];
}
@ObjectType()
class UserDetailsList {
  @Field({ nullable: true })
  userId: number;
}
@ObjectType()
class DetailsList {
  @Field({ nullable: true })
  body: string;
  @Field({ nullable: true })
  title: string;
  @Field({ nullable: true })
  warehouseReviewId: string;
}
@ObjectType()
class NotificationDataList {
  @Field({ nullable: true })
  id: number;
  @Field({ nullable: true })
  senderId: number;
  @Field({ nullable: true })
  receiverId: number;
  @Field({ nullable: true })
  isRead: boolean;
  @Field({ nullable: true })
  status: string;
  @Field({ nullable: true })
  userBusinessId: number;
  @Field({ nullable: true })
  user_businesses: UserDetailsList;
  @Field({ nullable: true })
  userBusinessRoleMappingId: number;
  @Field({ nullable: true })
  cts: Date;
  @Field({ nullable: true })
  fullName: string;
  @Field({ nullable: true })
  businessName: string;
  @Field({ nullable: true })
  businessOwner: boolean;
  @Field({ nullable: true })
  isSeen: boolean;
  @Field({ nullable: true })
  details: DetailsList;
  @Field({ nullable: true })
  type: string;
}
@ObjectType()
export class NotificationDataListModel extends CommonResponse {
  @Field(() => [NotificationDataList], { nullable: true })
  data: NotificationDataList[];
}

@ObjectType()
export class CheckUserName extends CommonResponse {
  @Field({ nullable: true })
  available: boolean;
  @Field(() => RoleData, { nullable: true })
  roles: RoleData;
}
@ObjectType()
export class UserInvitationValidationModel extends CommonResponse {
  @Field({ nullable: true })
  available: boolean;
  @Field({ nullable: true, defaultValue: 0 })
  availableCount: number;
}

@ObjectType('PromotionUser')
export class PromotionUser extends BaseModel {
  @Field({ nullable: true })
  userType?: string;
  @Field(() => RoleData, { nullable: true })
  roles?: RoleData;
  @Field({ nullable: true })
  email?: string;
  @Field({ nullable: true })
  fullName?: string;
  @Field({ nullable: true })
  phoneNumber?: number;
  @Field({ nullable: true })
  message?: string;
  @Field()
  status?: number;
  @Field({ nullable: true })
  accessToken?: string;
}

@ObjectType('PromotionUserModel')
export class PromotionUserModel {
  @Field()
  id: number;

  @Field()
  fullName?: string;

  @Field()
  email?: string;

  @Field()
  phoneNumber?: number;

  @Field(() => RoleData, { nullable: true })
  roles?: RoleData;
}

@ObjectType()
class UserSubscriptionPackage {
  @Field({ nullable: true })
  id: number;
  @Field({ nullable: true })
  packageId: number;
  @Field({ nullable: true })
  isActive: boolean;
  @Field({ nullable: true })
  expireDate: string;
  @Field({ nullable: true })
  startDate?: string;
  @Field({ nullable: true })
  packageName?: string;
}
@ObjectType()
export class UserDetailsBaseOnUserIdData extends User {
  @Field(() => [UserSubscriptionPackage], { nullable: true })
  user_package_subscription: UserSubscriptionPackage[];
}

@ObjectType()
export class UserDetailsBaseOnUserId extends CommonResponse {
  @Field(() => UserDetailsBaseOnUserIdData, { nullable: true })
  data: UserDetailsBaseOnUserIdData;
}

@ObjectType()
export class FlowUserTokenResModel extends CommonResponse {
  @Field({ nullable: false })
  token: string;
}
