import { Module } from '@nestjs/common';
import { MarketingResolver } from './marketing.resolver';
import { MarketingService } from './marketing.service';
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
    MarketingResolver,
    MarketingService,
    PrismaService,
    ResponseStatus,
    CommonException,
    CommonResponse,
    PrismaErrorCode,
    StatusCode,
  ],
})
export class MarketingModule {}
