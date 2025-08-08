import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { PasswordService } from '../common/utils/password.service';
import { GqlAuthGuard } from '../common/middleware/gql-auth.guard';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { JwtStrategy } from '../common/middleware/jwt.strategy';
import { SecurityConfig } from 'src/common/configs/config.interface';
import { UsersService } from '../api/users/users.service';
import { CommonService } from '../common/utils/common.service';
import {
  ResponseStatus,
  StatusCode,
  CommonException,
  PrismaErrorCode,
  CommonResponse,
} from '../common/utils/response-status';
import { Messages } from '../common/constants/messages';
import { ErrorMailService } from '../common/utils/error.mail.service';
import { ErrorInterceptorMail } from '../middleware/interceptor.error.mail';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      useFactory: async (configService: ConfigService) => {
        const securityConfig = configService.get<SecurityConfig>('security');
        return {
          secret: configService.get<string>('JWT_ACCESS_SECRET'),
          signOptions: {
            expiresIn: securityConfig.expiresIn,
          },
        };
      },
      inject: [ConfigService],
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60, // time to live in seconds
          limit: 10, // max requests per ttl
        },
      ],
    }),
  ],
  providers: [
    AuthService,
    AuthResolver,
    JwtStrategy,
    GqlAuthGuard,
    PasswordService,
    UsersService,
    CommonService,
    ResponseStatus,
    StatusCode,
    Messages,
    ErrorMailService,
    CommonException,
    ErrorInterceptorMail,
    PrismaErrorCode,
    CommonResponse,
  ],
  exports: [GqlAuthGuard, AuthService],
})
export class AuthModule {}
