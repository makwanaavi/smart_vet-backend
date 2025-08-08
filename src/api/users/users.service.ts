import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from 'nestjs-prisma';
import { PasswordService } from '../../common/utils/password.service';
import {
  CommonException,
  PrismaErrorCode,
  ResponseStatus,
  StatusCode,
} from '../../common/utils/response-status';
import { Messages } from '../../common/constants/messages';
import { CommonService } from '../../common/utils/common.service';
import { S3Config } from '../../common/configs/config.interface';
import { UpdatePromotionUserDetails } from './input/users.input';
import { Prisma } from '@prisma/client';
import axios from 'axios';
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHash: PasswordService,
    readonly configService: ConfigService,
    readonly responseStates: ResponseStatus,
    readonly statusCode: StatusCode,
    private messages: Messages,
    private readonly responseStatus: ResponseStatus,
    private readonly common: CommonService,
    private apiCommonService: CommonService,
    private readonly prismaErrorCode: PrismaErrorCode,
    private readonly commonException: CommonException,
  ) {}

  async getUsersDetails(userId: string) {
    try {
      if (!userId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.users.findFirst({
        where: {
          id: userId,
        },
        select: {
          id: true,
          email: true,
          name: true,
          first_name: true,
          last_name: true,
          confirmation_token: true,
          confirmed_at: true,
          timezone: true,
          has_sms_notifications: true,
          mute_notifications_until: true,
          remember_token: true,
          last_login: true,
          features: true,
          created_at: true,
          updated_at: true,
          deleted_at: true,
          is_professional: true,
          is_admin: true,
          is_owner: true,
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

  async checkEmail(email: string) {
    try {
      if (!email?.trim()) {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const records = await this.prisma.users.findFirst({
        where: {
          email: email?.toLocaleLowerCase()?.trim(),
        },
        select: {
          email: true,
          id: true,
        },
      });
      if (records) {
        return {
          available: false,
          message: this.responseStates.emailAddressAlreadyExists,
          status: HttpStatus.ACCEPTED,
        };
      }
      return {
        available: true,
        message: this.responseStates.success,
        status: HttpStatus.OK,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async checkPhoneNumber(phoneNumber: number) {
    try {
      if (!phoneNumber || typeof phoneNumber !== 'number') {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      // const records = await this.prisma.users.findFirst({
      //   where: {
      //     phoneNumber: {
      //       equals: phoneNumber,
      //       path: ['phoneNumber'],
      //     },
      //   },
      //   select: {
      //     phoneNumber: true,
      //   },
      // });
      // return records
      //   ? {
      //       available: false,
      //       message: this.responseStates.phoneNumberAlreadyExists,
      //       status: HttpStatus.ACCEPTED,
      //     }
      //   : {
      //       available: true,
      //       message: this.responseStates.success,
      //       status: HttpStatus.OK,
      //     };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async getProfile(id: string) {
    try {
      // const profileData: any = await this.prisma.users.findFirst({
      //   where: {
      //     id: id,
      //   },
      //   select: {
      //     id: true,
      //     firstName: true,
      //     lastName: true,
      //     middleName: true,
      //     phoneNumber: true,
      //     password: true,
      //     address: true,
      //     address2: true,
      //     email: true,
      //     profileUrl: true,
      //     countries: {
      //       select: {
      //         id: true,
      //         name: true,
      //       },
      //     },
      //     states: {
      //       select: {
      //         id: true,
      //         name: true,
      //       },
      //     },
      //     city: true,
      //     zipcode: true,
      //     agencyName: true,
      //     agencyUrl: true,
      //     agencyAddress: true,
      //     agentId: true,
      //   },
      // });
      // if (profileData) {
      //   profileData['isPassword'] = !!profileData?.password?.trim();
      //   profileData['isAddedByAgent'] = !!profileData?.agentId;
      //   return {
      //     data: profileData,
      //     message: this.responseStates.success,
      //     status: HttpStatus.OK,
      //   };
      // }
      return {
        data: [],
        message: this.responseStates.notFound,
        status: HttpStatus.OK,
      };
    } catch (error) {
      return {
        error: error,
        status: this.responseStates.error,
        message: error.message,
      };
    }
  }
  async editProfile(
    userId: string,
    firstName: string,
    lastName: string,
    middleName: string,
    address: string,
    addressTwo: string,
    city: string,
    phoneNumber: any,
    countryId: number,
    stateId: number,
    zipCode: number,
    email: string,
    salesId?: string,
    profileUrl?: string,
    removeEmail?: boolean,
  ) {
    try {
      // const editProfileData: any = await this.prisma.users.findFirst({
      //   where: {
      //     id: userId,
      //   },
      //   select: {
      //     id: true,
      //     email: true,
      //     phoneNumber: true,
      //     roleId: true,
      //   },
      // });
      return {
        data: [],
        message: this.responseStates.badRequest,
        status: HttpStatus.BAD_REQUEST,
      };
    } catch (error) {
      if (
        error?.message === this.responseStatus.invalidMobileNumber ||
        error?.message === this.responseStatus.invalidCountryCode
      ) {
        return {
          message: error.message,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      if (error?.code) {
        return await this.common.commonPrismaErrorHandler(error.code);
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async updateProfile(isRemove: boolean, userId: number, file: any) {
    try {
      let uploadImageData;
      if (file) {
        const { filename, createReadStream, mimetype, encoding } = file;
        await this.apiCommonService.validateImage(filename);
        const awsConfig = this.configService.get<S3Config>('s3');
        uploadImageData = await this.apiCommonService.singleUploadStream(
          filename,
          createReadStream(),
          awsConfig.userImage,
          awsConfig.publicBucket,
          mimetype,
          encoding,
        );
      }
      let profilePhoto;
      if (uploadImageData?.status === HttpStatus.OK) {
        profilePhoto = uploadImageData.data;
      }
      // const profileData = await this.prisma.users.update({
      //   data: {
      //     profileUrl: !isRemove ? profilePhoto : null,
      //     uts: new Date(),
      //   },
      //   where: {
      //     id: userId,
      //   },
      //   select: {
      //     id: true,
      //     profileUrl: true,
      //   },
      // });
      // if (profileData) {
      //   return {
      //     data: profileData,
      //     message: this.responseStates.success,
      //     status: HttpStatus.OK,
      //   };
      // }
      return {
        message: this.responseStates.badRequest,
        status: HttpStatus.BAD_REQUEST,
      };
    } catch (error) {
      if (error?.message === this.messages.validImageUpload) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: error?.message,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async getAllUsers(
    searchText: string,
    pageNumber = 1,
    pageSize = 10,
    sortBy = 'cts',
    sortOrder = 'asc',
    isActive: boolean,
    userStatusId: number[],
    countryId: number[],
    packageTypeId: number[],
    subscriptionCondition: string[],
    subscriptionPeriod: string[],
  ) {
    try {
      pageNumber = pageNumber > 0 ? pageNumber : 1;
      const limit = {
        take: pageSize,
        skip: pageSize * (pageNumber - 1),
      };
      if (sortBy === 'name') {
        sortBy = 'firstName';
      }
      const sortByColumn = {
        cts: {
          cts: sortOrder,
        },
        firstName: {
          firstName: sortOrder,
        },
        lastName: {
          lastName: sortOrder,
        },
        middleName: {
          middleName: sortOrder,
        },
        email: {
          email: sortOrder,
        },
        countryId: {
          countryId: sortOrder,
        },
      };
      if (!sortByColumn[sortBy]) {
        return {
          message: this.messages.invalidSorting,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      let userStatusCondition;
      if (userStatusId?.length && userStatusId?.length < 3) {
        userStatusCondition = {
          userStatusId: {
            in: userStatusId,
          },
        };
      }
      let emailCondition: any = {};
      if (process.env.ENV === 'PROD') {
        emailCondition = {
          OR: [
            {
              email: null,
            },
            {
              NOT: {
                email: {
                  endsWith: 'yopmail.com',
                },
              },
            },
          ],
        };
      }
      const whereCondition: any = {
        where: {
          ...emailCondition,
          ...userStatusCondition,
          roleId: 2,
        },
        orderBy: sortByColumn[sortBy],
      };
      if (countryId?.length > 0) {
        whereCondition.where['countryId'] = {
          in: countryId,
        };
      }
      if (packageTypeId?.length && packageTypeId?.length < 3) {
        whereCondition.where['user_package_subscription'] ??= {};
        whereCondition.where['user_package_subscription']['some'] = {
          isActive: true,
          packages: {
            packageTypeId: {
              in: packageTypeId,
            },
          },
        };
      }
      if (subscriptionCondition?.length && subscriptionCondition?.length < 3) {
        whereCondition.where['user_package_subscription'] ??= {};
        whereCondition.where['user_package_subscription']['some'] ??= {
          isActive: true,
        };
        subscriptionCondition.forEach((item) => {
          switch (item?.toLocaleLowerCase()) {
            case 'free':
              whereCondition.where['user_package_subscription']['some'] = {
                ...whereCondition.where['user_package_subscription']['some'],
                OR: [
                  ...(whereCondition.where['user_package_subscription']['some']
                    .OR || []),
                  {
                    expireDate: {
                      gt: new Date(),
                    },
                    paymentDetailsId: null,
                  },
                ],
              };
              break;
            case 'expired':
              whereCondition.where['user_package_subscription']['some'] = {
                ...whereCondition.where['user_package_subscription']['some'],
                OR: [
                  ...(whereCondition.where['user_package_subscription']['some']
                    .OR || []),
                  { status: 'expired' },
                  {
                    expireDate: {
                      lte: new Date(),
                    },
                  },
                ],
              };
              break;
            case 'paid':
              whereCondition.where['user_package_subscription']['some'] = {
                ...whereCondition.where['user_package_subscription']['some'],
                OR: [
                  ...(whereCondition.where['user_package_subscription']['some']
                    .OR || []),
                  {
                    isSubscription: true,
                    expireDate: {
                      gt: new Date(),
                    },
                    payment: true,
                  },
                ],
              };
              break;
            default:
              break;
          }
        });
      }
      if (subscriptionPeriod?.length && subscriptionPeriod?.length < 2) {
        whereCondition.where['user_package_subscription'] ??= {};
        whereCondition.where['user_package_subscription']['some'] = {
          ...whereCondition.where['user_package_subscription']['some'],
          isActive: true,
          paymentDetailsId: {
            not: null,
          },
          packages: {
            ...whereCondition.where['user_package_subscription']['some']
              ?.packages,
            packageInterval: {
              in: subscriptionPeriod,
            },
          },
        };
      }
      if (searchText) {
        const [firstNamePart, lastNamePart] = searchText.split(/\s+/g);
        whereCondition.where = {
          ...whereCondition.where,
          OR: [
            {
              firstName: {
                contains: firstNamePart ? firstNamePart.toLowerCase() : '',
                mode: 'insensitive',
              },
              lastName: {
                contains: lastNamePart ? lastNamePart.toLowerCase() : '',
                mode: 'insensitive',
              },
            },
            {
              firstName: {
                contains: searchText,
                mode: 'insensitive',
              },
            },
            {
              lastName: {
                contains: searchText,
                mode: 'insensitive',
              },
            },
            {
              middleName: {
                contains: searchText,
                mode: 'insensitive',
              },
            },
            {
              email: {
                contains: searchText,
                mode: 'insensitive',
              },
            },
            {
              phoneNumber: {
                path: ['phoneNumber'],
                equals: searchText,
              },
            },
            {
              address: {
                contains: searchText,
                mode: 'insensitive',
              },
            },
            {
              countries: {
                name: {
                  contains: searchText,
                  mode: 'insensitive',
                },
              },
            },
          ],
        };
      }
      const [profileData, totalCount]: any = await this.prisma.$transaction([
        this.prisma.users.findMany({
          ...limit,
          ...whereCondition,
          orderBy: sortByColumn[sortBy],
          select: {
            id: true,
            firstName: true,
            lastName: true,
            middleName: true,
            phoneNumber: true,
            userStatusId: true,
            address: true,
            email: true,
            cts: true,
            uts: true,
            profileUrl: true,
            zipcode: true,
            stateId: true,
            countries: {
              select: {
                id: true,
                name: true,
              },
            },
            user_businesses: {
              select: {
                id: true,
                name: true,
              },
              where: {
                isActive: true,
              },
            },
            user_package_subscription: {
              select: {
                isSubscription: true,
                status: true,
                expireDate: true,
                paymentDetailsId: true,
                packages: {
                  select: {
                    id: true,
                    amount: true,
                    packageInterval: true,
                    countries: {
                      select: {
                        id: true,
                        currency: true,
                      },
                    },
                    package_types: {
                      select: {
                        name: true,
                      },
                    },
                  },
                },
              },
              where: {
                isActive: true,
              },
              orderBy: {
                cts: 'desc',
              },
              take: 1,
            },
          },
        }),
        this.prisma.users.count({
          ...whereCondition,
          orderBy: sortByColumn[sortBy],
        }),
      ]);
      if (profileData?.length > 0 && totalCount) {
        for (const iterator of profileData) {
          iterator['businessCount'] = iterator?.user_businesses?.length || 0;
          if (iterator.user_package_subscription?.length > 0) {
            iterator.user_package_subscription.map((data) => {
              data.packages['name'] = data?.packages?.package_types?.name;
              data['isFreeTrial'] =
                data?.isSubscription ||
                (!data?.isSubscription && data?.paymentDetailsId) ||
                (!data?.isSubscription &&
                  data?.status === 'activated' &&
                  data?.paymentDetailsId)
                  ? false
                  : true;
            });
          }
        }
        return {
          data: profileData,
          totalCount: totalCount,
          message: this.responseStates.success,
          status: HttpStatus.OK,
        };
      }
      return {
        data: [],
        totalCount: 0,
        message: this.responseStates.notFound,
        status: HttpStatus.OK,
      };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientValidationError) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: error?.message,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async resetPassword(userId: string, newPassword: string) {
    try {
      if (!newPassword) {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const validatePassword =
        await this.passwordHash.passwordValidation(newPassword);
      if (validatePassword?.status === 400) {
        return validatePassword;
      }
      const getNewPassword = await this.passwordHash.hashPassword(newPassword);
      const userData: any = await this.prisma.users.update({
        data: {
          password: getNewPassword,
          updated_at: new Date(),
        },
        where: {
          id: userId,
        },
        select: {
          timezone: true,
          id: true,
        },
      });
      if (userData) {
        return {
          status: HttpStatus.OK,
          message: this.responseStatus.success,
        };
      }
      return {
        data: [],
        status: HttpStatus.BAD_REQUEST,
        message: this.responseStatus.badRequest,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async getUserDetails(userId: string) {
    try {
      if (!userId) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.invalidParams,
        };
      }
      const userData: any = await this.prisma.users.findFirst({
        where: {
          id: userId,
        },
        select: {
          id: true,
          email: true,
          first_name: true,
          last_name: true,
        },
      });
      if (userData) {
        userData['isoCode'] = userData?.countries?.isoCode;
        userData['planName'] =
          userData?.user_package_subscription[0]?.packages?.package_types?.name;
        userData['packageId'] =
          userData?.user_package_subscription[0]?.packages?.id;
        userData['startDate'] =
          userData?.user_package_subscription[0]?.startDate;
        userData['expireDate'] =
          userData?.user_package_subscription[0]?.expireDate;
        userData['isFreeTrial'] =
          !userData?.user_package_subscription[0]?.paymentDetailsId;
        userData['nextRecurringDate'] =
          userData?.user_package_subscription[0]?.expireDate;
        userData['amount'] =
          userData?.user_package_subscription[0]?.packages?.amount;
        userData['offerAmount'] =
          userData?.user_package_subscription[0]?.packages?.offerAmount;
        userData['paymentMethod'] = userData?.user_package_subscription[0]
          ?.razorpaySubscriptionId
          ? userData?.user_package_subscription[0]?.payment_details
              ?.paymentIntentsDescTwo?.method
          : 'card';
        userData['userStatus'] = userData?.user_status?.status;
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
  async checkAppleUserId(appleUserId: string) {
    try {
      if (!appleUserId?.trim()) {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const records = await this.prisma.users.findFirst({
        where: {
          id: appleUserId?.trim(),
        },
        select: {
          id: true,
        },
      });
      if (records) {
        return {
          available: false,
          message: this.responseStates.AppleIdAlreadyExists,
          status: HttpStatus.ACCEPTED,
        };
      }
      return {
        available: true,
        message: this.responseStates.success,
        status: HttpStatus.OK,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async checkAndVerifyEmailStatus(email: string) {
    try {
      if (!email?.trim()) {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const records = await this.prisma.users.findFirst({
        where: {
          OR: [
            {
              email: email.toLocaleLowerCase().trim(),
            },
            {
              first_name: email.toLocaleLowerCase().trim(),
            },
          ],
        },
        select: {
          email: true,
          first_name: true,
        },
      });
      return {
        available: true,
        message: this.responseStates.success,
        roles: null,
        status: HttpStatus.OK,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async checkAndVerifyPhoneNumberStatus(phoneNumber: number) {
    try {
      if (!phoneNumber || typeof phoneNumber !== 'number') {
        return {
          message: this.responseStates.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const phoneNumberStatus = await this.prisma.users.findFirst({
        where: {},
        select: {},
      });
      return {
        available: true,
        message: this.responseStates.success,
        status: HttpStatus.OK,
        roles: null,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async checkUserName(userName: string) {
    try {
      const userNameRegex = /^(?=.*[A-Za-z])[A-Za-z0-9_-]{3,15}$/;
      if (!userNameRegex.test(userName)) {
        return {
          available: false,
          message: this.responseStates.invalidUserName,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      const records = await this.prisma.users.findFirst({
        where: {
          first_name: userName?.toLocaleLowerCase(),
        },
        select: {
          first_name: true,
        },
      });
      if (records) {
        return {
          available: false,
          message: this.responseStates.userNameAlreadyExists,
          roles: records.first_name,
          status: HttpStatus.ACCEPTED,
        };
      }
      return {
        available: true,
        message: this.responseStates.success,
        roles: null,
        status: HttpStatus.OK,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async getUserDetailsBaseOnUserIdAsync(userId: string) {
    try {
      const result: any = await this.prisma.users.findUnique({
        select: {
          first_name: true,
          last_name: true,
          email: true,
        },
        where: {
          id: userId,
        },
      });
      if (result) {
        return {
          status: HttpStatus.OK,
          message: this.messages.success,
          data: result,
        };
      }
      return {
        status: HttpStatus.OK,
        message: this.messages.notFound,
        data: null,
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
