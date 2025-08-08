import { Injectable, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'nestjs-prisma';
import { v4 as uuidv4 } from 'uuid';
import {
  CommonException,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';
import {
  AddClientInput,
  UpdateClientInput,
  updateStatusInput,
} from './dto/client.dto';

@Injectable()
export class ClientsService {
  constructor(
    private readonly prisma: PrismaService,
    readonly responseStates: ResponseStatus,
    private readonly responseStatus: ResponseStatus,
  ) {}

  async getClient(
    tenantId: number,
    isDeleted: boolean,
    pageNumber: number,
    pageSize: number,
  ) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      pageNumber = pageNumber > 0 ? pageNumber : 1;
      const limit = {
        take: pageSize,
        skip: pageSize * (pageNumber - 1),
      };
      const whereClause: any = {
        tenant_id: tenantId,
      };
      if (isDeleted) {
        whereClause.deleted_at = { not: null };
      } else {
        whereClause.deleted_at = null;
      }
      const [clients, totalCount] = await Promise.all([
        this.prisma.clients.findMany({
          where: whereClause,
          select: {
            id: true,
            tenant_id: true,
            user_id: true,
            address_id: true,
            name: true,
            first_name: true,
            last_name: true,
            email: true,
            timezone: true,
            phone_number_country_code: true,
            phone_number: true,
            created_at: true,
            updated_at: true,
            deleted_at: true,
          },
          orderBy: {
            created_at: 'desc',
          },
          ...limit,
        }),
        this.prisma.clients.count({
          where: whereClause,
        }),
      ]);
      if (clients) {
        return {
          data: clients,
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

  async getClientDetailsById(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.clients.findFirst({
        where: {
          id: id,
        },
        select: {
          id: true,
          tenant_id: true,
          user_id: true,
          address_id: true,
          name: true,
          first_name: true,
          last_name: true,
          email: true,
          timezone: true,
          phone_number_country_code: true,
          phone_number: true,
          id_number: true,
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

  async updateClient(input: UpdateClientInput) {
    try {
      const {
        id,
        firstName,
        lastName,
        email,
        timezone,
        phoneNumberCountryCode,
        phoneNumber,
        idNumber,
      } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const updateClient = await this.prisma.clients.update({
        where: { id },
        data: {
          name: `${firstName} ${lastName}`,
          first_name: firstName,
          last_name: lastName,
          email: email,
          timezone: timezone,
          phone_number_country_code: phoneNumberCountryCode,
          phone_number: phoneNumber,
          id_number: idNumber,
          updated_at: new Date(),
        },
      });
      if (updateClient) {
        return {
          data: updateClient,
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

  async deleteClientById(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const deletedClient = await this.prisma.clients.update({
        where: { id },
        data: { deleted_at: new Date() },
      });
      if (deletedClient) {
        return {
          data: deletedClient,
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

  async restoreClient(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const deletedClient = await this.prisma.clients.update({
        where: { id },
        data: { deleted_at: null },
      });
      if (deletedClient) {
        return {
          data: deletedClient,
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

  async getAddresses(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.addresses.findFirst({
        where: {
          tenant_id: tenantId,
        },
        select: {
          id: true,
          tenant_id: true,
          addressable_id: true,
          addressable_type: true,
          address_line_1: true,
          address_line_2: true,
          address_line_3: true,
          address_line_4: true,
          locality: true,
          province: true,
          province_full: true,
          postal_code: true,
          country: true,
          country_full: true,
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

  async getProfessional(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.professionals.findFirst({
        where: {
          tenant_id: tenantId,
        },
        select: {
          id: true,
          tenant_id: true,
          user_id: true,
          clinic_id: true,
          pims_id: true,
          employee_license_number: true,
          name: true,
          first_name: true,
          last_name: true,
          email: true,
          position: true,
          biography: true,
          phone_number_country_code: true,
          phone_number: true,
          bridge_phone_number: true,
          invite_token: true,
          has_admin_notifications: true,
          invited_at: true,
          accepted_at: true,
          created_at: true,
          updated_at: true,
          deleted_at: true,
          stripe_account_id: true,
          stripe_account_status: true,
          google_calendar_credentials: true,
          google_calendar_enabled: true,
          is_featured: true,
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

  async getClinics(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.clinics.findMany({
        where: {
          tenant_id: tenantId,
        },
        select: {
          id: true,
          tenant_id: true,
          address_id: true,
          name: true,
          email: true,
          phone_number_country_code: true,
          phone_number: true,
          is_featured: true,
          is_taxable: true,
          stripe_account_id: true,
          stripe_account_status: true,
          platform_fee_percent: true,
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
  async addClient(input: AddClientInput) {
    try {
      const {
        tenantId,
        userId,
        addressId,
        firstName,
        lastName,
        email,
        timezone,
        phoneNumberCountryCode,
        phoneNumber,
      } = input;
      if (!tenantId || !firstName || !lastName) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const client = await this.prisma.clients.create({
        data: {
          id: uuidv4(),
          tenant_id: tenantId,
          user_id: userId,
          address_id: addressId,
          name: `${firstName} ${lastName}`,
          first_name: firstName,
          last_name: lastName,
          email: email,
          timezone: timezone,
          phone_number_country_code: phoneNumberCountryCode,
          phone_number: phoneNumber,
          created_at: new Date(),
        },
      });
      return {
        data: client,
        status: HttpStatus.CREATED,
        message: this.responseStatus.success,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async updateNotificationStatus(input: updateStatusInput) {
    try {
      const { userId, status } = input;
      if (!userId || typeof status !== 'boolean') {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const muteValue = status ? null : new Date();
      const updateUser = await this.prisma.users.update({
        where: { id: userId },
        data: {
          mute_notifications_until: muteValue,
          updated_at: new Date(),
        },
      });
      if (updateUser) {
        return {
          data: updateUser,
          status: HttpStatus.OK,
          message: this.responseStatus.success,
        };
      }
      return {
        data: updateUser,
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
