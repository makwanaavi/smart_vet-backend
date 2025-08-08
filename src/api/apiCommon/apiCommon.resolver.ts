import { UseGuards, UseInterceptors } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserEntity } from '../../common/decorators/user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';
import { RoleGuard } from '../../common/middleware/role-auth.guard';
import { CommonResponse } from '../../common/utils/common.response';
import { User } from '../users/models/user.model';
import { Input } from '../../auth/dto/login.input';
import { LogoutDto, TokenInput } from './dto/apiCommon.dto';
import { ApiCommonService } from './apiCommon.service';

import { RolesEnum } from '../../common/decorators/roles.enum';
import { Pagination } from '../../common/dto/pagination.model';

import { DataDecryptionInterceptor } from '../../auth/auth.interceptor';
import { UserIpAddress } from '../../common/decorators/ip-address.decorator';
import { PhoneNumberObjectV1 } from '../../auth/dto/signup.input';
import { Throttle } from '@nestjs/throttler';

@Resolver()
export class ApiCommonResolver {
  constructor(private apiCommonService: ApiCommonService) {}

  @Mutation(() => CommonResponse)
  @UseGuards(GqlAuthGuard, RoleGuard)
  @Roles(RolesEnum.admin, RolesEnum.professional_user)
  async logout(
    @UserEntity() { deviceId }: User,
    @Args() { isRemove }: LogoutDto,
  ) {
    return await this.apiCommonService.logout(deviceId, isRemove);
  }
}
