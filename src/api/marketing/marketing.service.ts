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
  AddCouponsInput,
  updateCouponsInput,
  AddAnaliticsInput,
  AddSocialMediaInput,
} from './dto/marketing.dto';

@Injectable()
export class MarketingService {
  constructor(
    private readonly prisma: PrismaService,
    readonly responseStates: ResponseStatus,
    private readonly responseStatus: ResponseStatus,
  ) {}

  async getCoupons(
    tenantId: number,
    pageNumber: number,
    pageSize: number,
    sortBy: string,
    sortOrder: string,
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
      const allowedSortFields = [
        'name',
        'code',
        'uses',
        'expires_at',
        'created_at',
        'amount_off',
        'percent_off',
      ];
      const orderByField = allowedSortFields.includes(sortBy)
        ? sortBy
        : 'created_at';

      const [couponData, totalCount] = await Promise.all([
        this.prisma.coupons.findMany({
          where: {
            tenant_id: tenantId,
            deleted_at: null,
          },
          select: {
            id: true,
            tenant_id: true,
            name: true,
            code: true,
            uses: true,
            is_featured: true,
            is_enabled: true,
            has_unlimited_client_uses: true,
            amount_off: true,
            percent_off: true,
            starts_at: true,
            expires_at: true,
            created_at: true,
            updated_at: true,
            deleted_at: true,
          },
          orderBy: {
            [orderByField]: sortOrder,
          },
          ...limit,
        }),
        this.prisma.coupons.count({
          where: {
            tenant_id: tenantId,
            deleted_at: null,
          },
        }),
      ]);
      if (couponData) {
        return {
          data: couponData,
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

  async addCoupons(input: AddCouponsInput) {
    try {
      const {
        name,
        code,
        uses,
        isFeatured,
        isEnabled,
        hasUnlimitedClientUses,
        amountOff,
        percentOff,
        expiresAt,
        tenantId,
      } = input;
      if (!name || !code || !tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.coupons.create({
        data: {
          id: uuidv4(),
          tenant_id: tenantId,
          name: name,
          code: code,
          uses: uses,
          is_featured: isFeatured,
          is_enabled: isEnabled,
          has_unlimited_client_uses: hasUnlimitedClientUses,
          amount_off: amountOff,
          percent_off: percentOff,
          starts_at: new Date(),
          expires_at: expiresAt,
          created_at: new Date(),
        },
      });
      return {
        data: resData,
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

  async updateCoupons(input: updateCouponsInput) {
    try {
      const { id, name, isFeatured, isEnabled, hasUnlimitedClientUses } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const updateCoupon = await this.prisma.coupons.update({
        where: { id },
        data: {
          name: name,
          is_featured: isFeatured,
          is_enabled: isEnabled,
          has_unlimited_client_uses: hasUnlimitedClientUses,
          updated_at: new Date(),
        },
      });
      if (updateCoupon) {
        return {
          data: updateCoupon,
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

  async deleteCoupons(id: string) {
    try {
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.coupons.update({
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

  async getAnalitics(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.tenants.findFirst({
        where: {
          id: tenantId,
        },
        select: {
          id: true,
          google_analytics_id: true,
          facebook_analytics_id: true,
          created_at: true,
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

  async saveAnalitics(input: AddAnaliticsInput) {
    try {
      const { id, googleAnanicsId, facebookAnaliticsId } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.tenants.update({
        where: { id },
        data: {
          google_analytics_id: googleAnanicsId,
          facebook_analytics_id: facebookAnaliticsId,
          updated_at: new Date(),
        },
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

  async getSocialMedia(tenantId: number) {
    try {
      if (!tenantId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.tenants.findFirst({
        where: {
          id: tenantId,
        },
        select: {
          id: true,
          meta: true,
          created_at: true,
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

  async saveSocialMedia(input: AddSocialMediaInput) {
    try {
      const { id, socialData } = input;
      if (!id) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const resData = await this.prisma.tenants.update({
        where: { id },
        data: {
          meta: socialData,
          updated_at: new Date(),
        },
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
