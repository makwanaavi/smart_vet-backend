import { Injectable, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'nestjs-prisma';
import {
  CommonException,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
    readonly responseStates: ResponseStatus,
    private readonly responseStatus: ResponseStatus,
  ) {}

  async getAppointment(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.appointments.findFirst({
        where: {
          tenant_id: tenantId,
        },
        select: {
          id: true,
          tenant_id: true,
          consultation_id: true,
          starts_at: true,
          ends_at: true,
          has_sent_reminder: true,
          has_sent_request_reminder: true,
          created_at: true,
          updated_at: true,
          canceled_at: true,
          deleted_at: true,
          professional_id: true,
          request_expires_at: true,
          reserved_at: true,
          reserved_by: true,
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

  async getSchedule(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const [schedules, totalCount] = await Promise.all([
        this.prisma.schedules.findMany({
          where: {
            tenant_id: tenantId,
          },
          select: {
            id: true,
            professional_id: true,
            tenant_id: true,
            provider_id: true,
            type: true,
            weekday: true,
            date: true,
            from: true,
            to: true,
            is_available: true,
            created_at: true,
            updated_at: true,
          },
          orderBy: {
            created_at: 'desc',
          },
        }),
        this.prisma.schedules.count({
          where: {
            tenant_id: tenantId,
          },
        }),
      ]);
      const formattedData = schedules.map((item) => ({
        ...item,
        id: item.id ? Number(item.id) : undefined,
      }));
      if (schedules) {
        return {
          data: formattedData,
          totalCount,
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
