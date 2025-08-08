import { HttpStatus, UseGuards, UseInterceptors } from '@nestjs/common';
import {
  GqlAuthGuard,
  GqlPromotionUserGuard,
} from '../../common/middleware/gql-auth.guard';
import { UsersService } from './users.service';
import {
  CheckEmailUserName,
  CheckUserName,
  DeleteAccountModel,
  ExpirePlanModel,
  FlowUserTokenResModel,
  GetUserDemoSettingModel,
  NotificationDataListModel,
  ProfileModel,
  PromotionUserModel,
  User,
  UserDetails,
  UsersDetails,
  UserDetailsBaseOnUserId,
  UserInvitationValidationModel,
  UsersDataModel,
} from './models/user.model';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserEntity } from '../../common/decorators/user.decorator';
import {
  ActiveInactiveClientByAgentDto,
  AllUsers,
  CheckEmailInput,
  CheckPhoneNumberInput,
  CheckUserIdInput,
  CheckUserNameInput,
  EditAgentProfileArgs,
  EditProfileInput,
  GetUserDetailsBaseOnUserId,
  UpdateDefaultCountryArg,
  UpdatePromotionUserDetails,
  UserDetailsDto,
  UsersDetailsDto,
  UserInvitationValidationDto,
  ResetPasswordDto,
} from './input/users.input';
import { RoleGuard } from '../../common/middleware/role-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CommonResponse } from '../../common/utils/common.response';
import { DataDecryptionInterceptor } from '../../auth/auth.interceptor';
import { Input } from '../../auth/dto/login.input';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { ResponseStatus } from '../../common/utils/response-status';
import { UsersInterceptor } from './interceptors/user.interceptors';
import { RolesEnum } from '../../common/decorators/roles.enum';
import { Pagination } from '../../common/dto/pagination.model';
import { CommonService } from '../../common/utils/common.service';
// import { GqlThrottlerGuard } from '../../common/middleware/throttler-guard';
import { Throttle } from '@nestjs/throttler';

@Resolver(() => User)
export class UsersResolver {
  constructor(
    private usersService: UsersService,
    private commonService: CommonService,
    private readonly responseStatus: ResponseStatus,
  ) {}

  @Query(() => User)
  async me(@UserEntity() user: User): Promise<User> {
    return user;
  }

  @Query(() => UsersDetails)
  @UseGuards(GqlAuthGuard)
  async getUsersDetails(@Args() { userId }: UsersDetailsDto) {
    return await this.usersService.getUsersDetails(userId);
  }

  @Query(() => CheckEmailUserName)
  async checkEmail(@Args() { email }: CheckEmailInput) {
    return await this.usersService.checkEmail(email);
  }
  @Query(() => ProfileModel)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin)
  async getProfile(@UserEntity() user: User) {
    return await this.usersService.getProfile(user.id);
  }
  @Mutation(() => ProfileModel)
  @UseGuards(GqlAuthGuard, RoleGuard)
  // @UseGuards(GqlThrottlerGuard)
  @Throttle({ default: { limit: 2, ttl: 60000 } })
  @UseInterceptors(UsersInterceptor)
  @Roles(RolesEnum.admin, RolesEnum.professional_user, RolesEnum.owner)
  async editProfile(
    @UserEntity() user: User,
    @Args()
    {
      userId,
      firstName,
      lastName,
      middleName,
      address,
      addressTwo,
      phoneNumber,
      city,
      countryId,
      stateId,
      zipCode,
      email,
      salesId,
      profileUrl,
      removeEmail,
    }: EditProfileInput,
  ) {
    if (!userId) {
      return {
        message: this.responseStatus.invalidParams,
        status: HttpStatus.BAD_REQUEST,
      };
    }
    return await this.usersService.editProfile(
      userId || user.id,
      firstName?.trim(),
      lastName?.trim(),
      middleName?.trim(),
      address?.trim(),
      addressTwo?.trim(),
      city?.trim(),
      phoneNumber,
      countryId,
      stateId,
      zipCode,
      email?.trim(),
      salesId,
      profileUrl?.trim(),
      removeEmail,
    );
  }
  @Query(() => UsersDataModel)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin)
  async getAllUsers(
    @Args()
    {
      searchText,
      pageNumber,
      pageSize,
      sortBy,
      sortOrder,
      isActive,
      userStatusId,
      countryId,
      packageTypeId,
      subscriptionCondition,
      subscriptionPeriod,
    }: AllUsers,
  ) {
    return await this.usersService.getAllUsers(
      searchText?.trim(),
      pageNumber,
      pageSize,
      sortBy,
      sortOrder,
      isActive,
      userStatusId,
      countryId,
      packageTypeId,
      subscriptionCondition,
      subscriptionPeriod,
    );
  }
  @Query(() => UserDetails)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin)
  async getUserDetails(@Args() { userId }: UserDetailsDto) {
    return await this.usersService.getUserDetails(userId);
  }
  @Query(() => CheckEmailUserName)
  async checkAndVerifyEmailStatus(@Args() { email }: CheckEmailInput) {
    return await this.usersService.checkAndVerifyEmailStatus(email);
  }
  @Query(() => CheckUserName)
  async checkUserName(@Args() { userName }: CheckUserNameInput) {
    return await this.usersService.checkUserName(userName?.trim());
  }

  @Query(() => UserDetailsBaseOnUserId)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin, RolesEnum.owner, RolesEnum.professional_user)
  async getUserDetailsBaseOnUserId(
    @Args()
    { userId }: GetUserDetailsBaseOnUserId,
    @UserEntity() user: User,
  ) {
    return await this.usersService.getUserDetailsBaseOnUserIdAsync(userId);
  }

  @Query(() => CommonResponse)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin, RolesEnum.owner, RolesEnum.professional_user)
  async resetPassword(
    @Args() data: ResetPasswordDto,
    @UserEntity() user: User,
  ) {
    return await this.usersService.resetPassword(user.id, data.newPassword);
  }
}
