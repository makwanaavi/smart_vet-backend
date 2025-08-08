import { HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { Messages } from '../../common/constants/messages';
import { CommonService } from '../../common/utils/common.service';
import { ConfigService } from '@nestjs/config';
import {
  CommonException,
  CommonResponse,
  PrismaErrorCode,
  statusMessages,
} from '../../common/utils/response-status';
import axios from 'axios';
import { UsersService } from '../users/users.service';
import { AuthService } from '../../auth/auth.service';
import { PasswordService } from '../../common/utils/password.service';
import { FileUpload } from 'graphql-upload';
import { Prisma } from '@prisma/client';
import { S3Config } from '../../common/configs/config.interface';
import {
  quickCampaignDataPoint,
  quickCampaignPlatformAndAccessLimitMapping,
} from '../../common/utils/static-response';

@Injectable()
export class ApiCommonService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly messages: Messages,
    private readonly common: CommonService,
    private apiCommonService: CommonService,
    private readonly configService: ConfigService,
    private readonly prismaErrorCode: PrismaErrorCode,
    private readonly commonException: CommonException,
    private readonly userService: UsersService,
    private readonly authService: AuthService,
    private readonly passwordService: PasswordService,
    private readonly commonResponse: CommonResponse,
  ) {}

  async logout(deviceId: string, isRemove: boolean) {
    try {
      // const logoutData = await this.prisma.user_login_devices.update({
      //   data: {
      //     fcmToken: isRemove ? null : undefined,
      //     isActive: false,
      //   },
      //   where: {
      //     deviceId: deviceId,
      //   },
      // });
      // if (logoutData) {
      //   return {
      //     status: HttpStatus.OK,
      //     message: this.messages.tokenRemoved,
      //   };
      // }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.badRequest,
      };
    } catch (error) {
      if (error?.code) {
        return await this.common.commonPrismaErrorHandler(error.code);
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
}
