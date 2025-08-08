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
  AddServiceCategoryInput,
  updateServicesCategoryInput,
  AddServiceInput,
  updateServicesInput,
} from './dto/services.dto';

@Injectable()
export class ServicesService {
  constructor(
    private readonly prisma: PrismaService,
    readonly responseStates: ResponseStatus,
    private readonly responseStatus: ResponseStatus,
  ) {}

  async getServices(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.services.findMany({
        where: {
          tenant_id: tenantId,
          deleted_at: null,
        },
        select: {
          id: true,
          tenant_id: true,
          name: true,
          via: true,
          description: true,
          features: true,
          amount: true,
          tax_percent: true,
          uses_tax_rate_integration: true,
          unit: true,
          unit_buffer_after: true,
          unit_buffer_before: true,
          metric: true,
          is_by_appointment: true,
          is_recorded: true,
          is_address_required: true,
          is_phone_required: true,
          is_message_required: true,
          is_billable: true,
          is_enabled: true,
          is_featured: true,
          has_all_professionals: true,
          is_public: true,
          is_client_cancelable: true,
          can_client_download_recordings: true,
          is_on_demand: true,
          on_demand_request_expiry_limit: true,
          request_option_1: true,
          request_option_2: true,
          request_option_3: true,
          request_option_4: true,
          ordinal: true,
          created_at: true,
          updated_at: true,
          deleted_at: true,
          archived_at: true,
        },
        orderBy: {
          created_at: 'desc',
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

  async addServices(input: AddServiceInput) {
    try {
      const {
        tenantId,
        name,
        description,
        via,
        features,
        ammount,
        taxPecent,
        userTaxRate,
        unit,
        unitBufferAfter,
        unitBufferBefore,
        metric,
        isByAppointment,
        isRecorded,
        isAddressRequired,
        isPhoneRequired,
        isMessageRequired,
        isBillable,
        isEnabled,
        isFeatured,
        hasAllProfessionals,
        isPublic,
        isClientCancelable,
        canClientDownloadRecordings,
        isOnDemand,
        onDemandRequestExpiryLimit,
        requestOption1,
        requestOption2,
        requestOption3,
        requestOption4,
        ordinal,
      } = input;
      if (
        !tenantId ||
        !name ||
        !description ||
        !ordinal ||
        !unit ||
        !metric ||
        !isByAppointment
      ) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const client = await this.prisma.services.create({
        data: {
          id: uuidv4(),
          tenant_id: tenantId,
          name: name,
          description: description,
          via: via,
          features: features,
          amount: ammount,
          tax_percent: taxPecent,
          uses_tax_rate_integration: userTaxRate,
          unit: unit,
          unit_buffer_after: unitBufferAfter,
          unit_buffer_before: unitBufferBefore,
          metric: metric,
          is_by_appointment: isByAppointment,
          is_recorded: isRecorded,
          is_address_required: isAddressRequired,
          is_phone_required: isPhoneRequired,
          is_message_required: isMessageRequired,
          is_billable: isBillable,
          is_enabled: isEnabled,
          is_featured: isFeatured,
          has_all_professionals: hasAllProfessionals,
          is_public: isPublic,
          is_client_cancelable: isClientCancelable,
          can_client_download_recordings: canClientDownloadRecordings,
          is_on_demand: isOnDemand,
          on_demand_request_expiry_limit: onDemandRequestExpiryLimit,
          request_option_1: requestOption1,
          request_option_2: requestOption2,
          request_option_3: requestOption3,
          request_option_4: requestOption4,
          ordinal: ordinal,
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

  async updateServices(input: updateServicesInput) {
    try {
      const {
        id,
        name,
        description,
        via,
        features,
        ammount,
        taxPecent,
        userTaxRate,
        unit,
        unitBufferAfter,
        unitBufferBefore,
        metric,
        isByAppointment,
        isRecorded,
        isAddressRequired,
        isPhoneRequired,
        isMessageRequired,
        isBillable,
        isEnabled,
        isFeatured,
        hasAllProfessionals,
        isPublic,
        isClientCancelable,
        canClientDownloadRecordings,
        isOnDemand,
        onDemandRequestExpiryLimit,
        requestOption1,
        requestOption2,
        requestOption3,
        requestOption4,
        ordinal,
      } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const updateClient = await this.prisma.services.update({
        where: { id },
        data: {
          name: name,
          description: description,
          via: via,
          features: features,
          amount: ammount,
          tax_percent: taxPecent,
          uses_tax_rate_integration: userTaxRate,
          unit: unit,
          unit_buffer_after: unitBufferAfter,
          unit_buffer_before: unitBufferBefore,
          metric: metric,
          is_by_appointment: isByAppointment,
          is_recorded: isRecorded,
          is_address_required: isAddressRequired,
          is_phone_required: isPhoneRequired,
          is_message_required: isMessageRequired,
          is_billable: isBillable,
          is_enabled: isEnabled,
          is_featured: isFeatured,
          has_all_professionals: hasAllProfessionals,
          is_public: isPublic,
          is_client_cancelable: isClientCancelable,
          can_client_download_recordings: canClientDownloadRecordings,
          is_on_demand: isOnDemand,
          on_demand_request_expiry_limit: onDemandRequestExpiryLimit,
          request_option_1: requestOption1,
          request_option_2: requestOption2,
          request_option_3: requestOption3,
          request_option_4: requestOption4,
          ordinal: ordinal,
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

  async deleteServices(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.services.update({
        where: { id },
        data: { deleted_at: new Date() },
      });
      if (resData) {
        return {
          data: resData,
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

  async getServicesCategory(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.service_categories.findMany({
        where: {
          tenant_id: tenantId,
          deleted_at: null,
        },
        select: {
          id: true,
          tenant_id: true,
          name: true,
          description: true,
          ordinal: true,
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

  async addServicesCategory(input: AddServiceCategoryInput) {
    try {
      const { tenantId, name, description } = input;
      if (!tenantId || !name || !description) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const client = await this.prisma.service_categories.create({
        data: {
          id: uuidv4(),
          tenant_id: tenantId,
          name: name,
          description: description,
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

  async updateServicesCategory(input: updateServicesCategoryInput) {
    try {
      const { id, name, description } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const updateClient = await this.prisma.service_categories.update({
        where: { id },
        data: {
          name: name,
          description: description,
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

  async deleteServicesCategory(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.service_categories.update({
        where: { id },
        data: { deleted_at: new Date() },
      });
      if (resData) {
        return {
          data: resData,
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
