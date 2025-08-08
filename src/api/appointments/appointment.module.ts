import { Module } from '@nestjs/common';
import { AppointmentsService } from './appointment.service';
import { AppointmentsResolver } from './appointment.resolver';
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
    AppointmentsResolver,
    AppointmentsService,
    PrismaService,
    ResponseStatus,
    CommonException,
    CommonResponse,
    PrismaErrorCode,
    StatusCode,
  ],
})
export class AppointmentsModule {}
