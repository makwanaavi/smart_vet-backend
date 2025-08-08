import { Injectable, HttpStatus } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import {
  CommonException,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';

@Injectable()
export class MessagesService {
  constructor(
    private readonly prisma: PrismaService,
    readonly responseStates: ResponseStatus,
    private readonly responseStatus: ResponseStatus,
  ) {}

  async getMessage(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.messages.findFirst({
        where: {
          tenant_id: tenantId,
        },
        select: {
          id: true,
          tenant_id: true,
          thread_id: true,
          body: true,
          written_by: true,
          is_read: true,
          created_at: true,
          updated_at: true,
          deleted_at: true,
        },
      });
      if (userData) {
        return {
          data: userData,
          status: HttpStatus.OK,
          message: this.responseStatus.success,
        };
      }
      return {
        data: null,
        status: HttpStatus.OK,
        message: this.responseStatus.notFound,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
}
