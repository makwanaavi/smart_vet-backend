import { Module } from '@nestjs/common';
import { ClientsResolver } from './client.resolver';
import { ClientsService } from './client.service';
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
    ClientsResolver,
    ClientsService,
    PrismaService,
    ResponseStatus,
    CommonException,
    CommonResponse,
    PrismaErrorCode,
    StatusCode,
  ],
})
export class ClientsModule {}
