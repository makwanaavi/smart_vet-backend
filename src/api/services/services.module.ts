import { Module } from '@nestjs/common';
import { ServicesResolver } from './services.resolver';
import { ServicesService } from './services.service';
import { PrismaService } from 'nestjs-prisma';
import {
  CommonException,
  CommonResponse,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';

@Module({
  providers: [
    ServicesResolver,
    ServicesService,
    PrismaService,
    ResponseStatus,
    CommonException,
    CommonResponse,
    PrismaErrorCode,
    StatusCode,
  ],
})
export class ServicesModule {}
