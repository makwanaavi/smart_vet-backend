import { Module } from '@nestjs/common';
import { MessagesResolver } from './message.resolver';
import { MessagesService } from './message.service';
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
    MessagesResolver,
    MessagesService,
    PrismaService,
    CommonException,
    CommonResponse,
    PrismaErrorCode,
    ResponseStatus,
    StatusCode,
  ],
})
export class MessagesModule {}
