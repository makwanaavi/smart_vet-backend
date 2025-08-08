import { Module } from '@nestjs/common';
import { ApiCommonService } from './apiCommon.service';
import { ApiCommonResolver } from './apiCommon.resolver';
import { PrismaService } from 'nestjs-prisma';
import { Messages } from '../../common/constants/messages';
import { CommonService } from '../../common/utils/common.service';

import {
  CommonException,
  CommonResponse,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';
import { ErrorInterceptorMail } from '../../middleware/interceptor.error.mail';
import { UsersService } from '../users/users.service';
import { AuthService } from '../../auth/auth.service';
import { PasswordService } from '../../common/utils/password.service';
import { JwtService } from '@nestjs/jwt';
@Module({
  providers: [
    ApiCommonService,
    ApiCommonResolver,
    PrismaService,
    Messages,
    CommonService,
    ResponseStatus,
    CommonException,
    PrismaErrorCode,
    ErrorInterceptorMail,
    UsersService,
    AuthService,
    PasswordService,
    StatusCode,
    JwtService,
    CommonResponse,
  ],
})
export class ApiCommonModule {}
