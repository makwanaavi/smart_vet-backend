import { Module } from '@nestjs/common';
import { UsersResolver } from './users.resolver';
import { UsersService } from './users.service';
import { PasswordService } from '../../common/utils/password.service';
import {
  CommonException,
  CommonResponse,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';
import { Messages } from '../../common/constants/messages';
import { ErrorsInterceptor } from '../../middleware/error.interceptor';
import { CommonService } from '../../common/utils/common.service';
import { ErrorMailService } from '../../common/utils/error.mail.service';
import { ErrorInterceptorMail } from '../../middleware/interceptor.error.mail';

@Module({
  imports: [],
  providers: [
    UsersResolver,
    UsersService,
    PasswordService,
    ResponseStatus,
    StatusCode,
    Messages,
    ErrorsInterceptor,
    CommonService,
    ErrorMailService,
    ErrorInterceptorMail,
    CommonException,
    PrismaErrorCode,
    CommonResponse,
  ],
  exports: [UsersService],
})
export class UsersModule {}
