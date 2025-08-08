import { PrismaService } from 'nestjs-prisma';
import { Injectable, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PasswordService } from '../common/utils/password.service';
import { v4 as uuidv4 } from 'uuid';
import {
  PhoneNumberObjectV1,
  SignupInput,
  SignupSalesInput,
  WhatsAppSignUpAndLoginInput,
  WhatsAppVerifyInput,
} from './dto/signup.input';
import { CommonService } from '../common/utils/common.service';
import { Auth, PromotionUserAuth } from './models/auth.model';
import { UsersService } from '../api/users/users.service';
import {
  ResponseStatus,
  CommonException,
  PrismaErrorCode,
} from '../common/utils/response-status';
import { Messages } from '../common/constants/messages';
import { compare } from 'bcrypt';
import { DeviceIdUpsert } from './interface/auth.service.interface';
import { SecurityConfig } from '../common/configs/config.interface';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';
import {
  DeleteAccountDto,
  forgetPasswordDto,
  LoginInput,
} from './dto/login.input';
import { RolesEnum } from '../common/decorators/roles.enum';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly configService: ConfigService,
    private readonly userService: UsersService,
    private readonly common: CommonService,
    private readonly responseStatus: ResponseStatus,
    private readonly messages: Messages,
    private readonly commonException: CommonException,
    private readonly responseStates: ResponseStatus,
    private readonly prismaErrorCode: PrismaErrorCode,
  ) {}

  async signup(signUpData: SignupInput): Promise<Auth> {
    try {
      const { tenantId, email, password, firstname, lastname, timezone } =
        signUpData;
      if (!email || !password || !this.common.checkValidEmail(email)) {
        return this.commonException.badRequest;
      }
      const checkEmailExist = await this.userService.checkEmail(email);
      if (checkEmailExist.status !== HttpStatus.OK) {
        return checkEmailExist;
      }
      const validatePassword = await this.passwordService.passwordValidation(
        signUpData?.password,
      );
      if (validatePassword?.status === HttpStatus.BAD_REQUEST) {
        return validatePassword;
      }
      const passwordHash = await this.passwordService.hashPassword(
        signUpData?.password,
      );
      const userData: any = await this.prisma.users.create({
        data: {
          id: uuidv4(),
          tenant_id: tenantId,
          email: email?.trim()?.toLocaleLowerCase(),
          password: passwordHash,
          first_name: firstname,
          name: `${firstname} ${lastname}`,
          last_name: lastname,
          timezone: timezone,
          is_professional: true,
        },
        select: {
          id: true,
          email: true,
        },
      });
      return {
        status: HttpStatus.OK,
        message: this.messages.success,
        user: userData,
      };
    } catch (error) {
      if (error?.code) {
        return await this.common.commonPrismaErrorHandler(error.code);
      }
      if (error?.status === HttpStatus.BAD_REQUEST) {
        return {
          message: error?.message,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      return {
        error: error,
        message: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }

  generateTokens(
    payload: {
      id: string;
      firstName?: string;
      lastName?: string;
      email?: string;
      userType?: string;
      timeZone?: string;
      roles?: any;
      tenant_id?: number;
    },
    expiresIn = process.env.TOKEN_EXPIRE_TIME || '180d',
  ): Auth {
    return {
      status: HttpStatus.OK,
      message: this.responseStatus.success,
      accessToken: this.generateAccessToken(payload, expiresIn),
      refreshToken: this.generateRefreshToken(payload),
    };
  }
  generateTokensWithExpireData(
    payload: {
      id: string;
      firstName?: string;
      lastName?: string;
      middleName?: string;
      email?: string;
      userType?: string;
      deviceId?: string;
      countries?: string;
      timeZone?: string;
      subUserType?: string;
      businessId?: number;
    },
    expiresIn,
  ): Auth {
    if (process.env.GENERATE_TOKEN_USING_USERID_AND_BUSINESS) {
      expiresIn = process.env.GENERATE_TOKEN_USING_USERID_AND_BUSINESS;
    }
    return {
      status: HttpStatus.OK,
      message: this.responseStatus.success,
      accessToken: this.generateAccessToken(payload, expiresIn),
      refreshToken: this.generateRefreshToken(payload),
    };
  }
  private generateAccessToken(
    payload: { id: string },
    expiresIn: string,
  ): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn,
    });
  }

  private generateRefreshToken(payload: { id: string }): string {
    const securityConfig = this.configService.get<SecurityConfig>('security');
    return this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: securityConfig.refreshIn,
    });
  }

  async login(loginDto: LoginInput) {
    try {
      if (!loginDto.email || !loginDto.password) {
        return this.commonException.badRequest;
      }
      if (
        loginDto.email &&
        !this.common.checkValidEmail(loginDto.email?.trim())
      ) {
        return this.commonException.invalidParam;
      }
      const userData: any = await this.prisma.users.findFirst({
        where: {
          email: loginDto.email,
        },
        select: {
          id: true,
          first_name: true,
          last_name: true,
          password: true,
          tenant_id: true,
          email: true,
          timezone: true,
          is_professional: true,
          is_admin: true,
          is_owner: true,
        },
      });
      if (!userData) {
        return this.commonException.notFound;
      }
      const passwordValid = await this.passwordService.validatePassword(
        loginDto.password,
        userData.password,
      );
      if (!passwordValid) {
        return {
          message: this.messages.invalidPassword,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      let rolesArr = [];
      if (userData?.is_professional) {
        rolesArr.push('professional_user');
      }
      if (userData?.is_admin) {
        rolesArr.push('admin');
      }
      if (userData?.is_owner) {
        rolesArr.push('owner');
      }
      const token = this.generateTokens({
        id: userData.id.toString(),
        firstName: userData.first_name,
        lastName: userData.last_name,
        email: userData.email,
        timeZone: userData?.timeZone,
        roles: rolesArr,
        tenant_id: userData?.tenant_id,
      });
      return {
        ...token,
        // user: userData,
        user: {
          id: userData.id.toString(),
          email: userData.email,
          firstName: userData.first_name,
          lastName: userData.last_name,
          fullName:
            `${userData.first_name ?? ''} ${userData.last_name ?? ''}`.trim() ||
            null,
          roles: rolesArr,
          tenantId: userData?.tenant_id,
        },
      };
    } catch (error) {
      if (error?.code) {
        return await this.common.commonPrismaErrorHandler(error.code);
      }
      if (error?.status === HttpStatus.BAD_REQUEST) {
        return {
          message: error?.message,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      return {
        error: error,
        message: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }

  async validateUser(payload: any, businessId?: any) {
    try {
      return await this.prisma.users.findFirst({
        where: {
          id: payload.id,
        },
        select: {
          id: true,
          first_name: true,
          last_name: true,
          email: true,
          name: true,
          tenant_id: true,
          timezone: true,
        },
      });
    } catch (error) {
      return {
        error: error,
        message: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }

  async forgotPassword(data: forgetPasswordDto) {
    try {
      const userData: any = await this.prisma.users.findFirst({
        where: {
          email: data.email,
        },
        select: {
          id: true,
          first_name: true,
          last_name: true,
          password: true,
          tenant_id: true,
          email: true,
          timezone: true,
          is_professional: true,
          is_admin: true,
          is_owner: true,
        },
      });
      if (!userData) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.userNotFound,
        };
      }
      const portalLink = this.configService.get<string>('PORTAL_LINK');
      let rolesArr = [];
      if (userData?.is_professional && userData?.is_professional === 1) {
        rolesArr.push('professional_user');
      }
      if (userData?.is_admin && userData?.is_admin === 1) {
        rolesArr.push('admin');
      }
      if (userData?.is_owner && userData?.is_owner === 1) {
        rolesArr.push('owner');
      }
      const token = this.generateTokens({
        id: userData.id.toString(),
        email: userData.email,
        timeZone: userData?.timeZone,
        roles: rolesArr,
        tenant_id: userData?.tenant_id,
      });
      const Link: string = `${portalLink}?token=${token.accessToken}`;
      const mailOptions = {
        subject: await this.common.translate(
          'en',
          'emailTemplates.passwordResetSubject',
        ),
        html: await this.common.translate(
          'en',
          'emailTemplates.passwordReset',
          [
            {
              username: userData?.name,
              resetLink: Link,
            },
          ],
        ),
        email: data.email,
        text: '',
      };
      return await this.common.sendEmailUsingSMTP(mailOptions);
    } catch (error) {
      return {
        error: error,
        message: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }
  async verifyToken(token: string) {
    try {
      const tokenData = await this.jwtService.verify(token);
      const verifyTokenData: any = await this.prisma.users.findUnique({
        where: {
          id: tokenData.id,
        },
        select: {
          id: true,
          email: true,
          first_name: true,
          last_name: true,
          timezone: true,
        },
      });
      if (verifyTokenData) {
        verifyTokenData['accessToken'] = token;
        return {
          data: verifyTokenData,
          status: HttpStatus.OK,
          message: this.responseStatus.success,
        };
      }
      return {
        data: tokenData,
        status: HttpStatus.OK,
        message: this.responseStatus.notFound,
      };
    } catch (error) {
      if (
        error?.message === 'invalid token' ||
        error?.message === 'invalid signature' ||
        error.message === 'jwt expired'
      ) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.invalidToken,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async deleteAccount(accountData: DeleteAccountDto, userData: any) {
    try {
      if (
        !accountData.deleteOptionId ||
        !accountData.password ||
        (userData.userType === 'admin' && !accountData.userId)
      ) {
        return {
          message: this.responseStatus.invalidParams,
          status: HttpStatus.BAD_REQUEST,
        };
      }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.badRequest,
      };
    } catch (error) {
      if (error?.code === this.prismaErrorCode.foreignKeyConstraintFailed) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: this.responseStatus.notFound,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
}
