import { GraphQLModule } from '@nestjs/graphql';
import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from 'nestjs-prisma';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppResolver } from './app.resolver';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './api/users/users.module';
import config from './common/configs/config';
import { loggingMiddleware } from './common/middleware/logging.middleware';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GqlConfigService } from './gql-config.service';
import { UsersService } from './api/users/users.service';
import { PasswordService } from './common/utils/password.service';
import {
  CommonException,
  ResponseStatus,
  StatusCode,
  PrismaErrorCode,
  CommonResponse,
} from './common/utils/response-status';
import { Messages } from './common/constants/messages';
import { CommonService } from './common/utils/common.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { SecurityConfig } from './common/configs/config.interface';
import { GqlAuthGuard } from './common/middleware/gql-auth.guard';
import { JwtStrategy } from './common/middleware/jwt.strategy';
import { AuthResolver } from './auth/auth.resolver';
import { AuthService } from './auth/auth.service';
import { ErrorMailService } from './common/utils/error.mail.service';
import { ApiCommonModule } from './api/apiCommon/apiCommon.module';
import { ErrorInterceptorMail } from './middleware/interceptor.error.mail';
import { ApiCommonService } from './api/apiCommon/apiCommon.service';
import { AppointmentsService } from './api/appointments/appointment.service';
import { AppointmentsModule } from './api/appointments/appointment.module';
import { ClientsModule } from './api/clients/client.module';
import { ClientsService } from './api/clients/client.service';
import { MessagesModule } from './api/messages/message.module';
import { MessagesService } from './api/messages/message.service';
import { ServicesModule } from './api/services/services.module';
import { ServicesService } from './api/services/services.service';
import { MarketingModule } from './api/marketing/marketing.module';
import { MarketingService } from './api/marketing/marketing.service';

export class CommonModule {
  static forRoot(options: { except?: any[] } = {}): DynamicModule {
    const imports = [
      ConfigModule.forRoot({
        envFilePath: '.env',
        isGlobal: true,
        load: [config],
      }),
      PrismaModule.forRoot({
        isGlobal: true,
        prismaServiceOptions: {
          middlewares: [loggingMiddleware()],
        },
      }),
      GraphQLModule.forRootAsync<ApolloDriverConfig>({
        driver: ApolloDriver,
        useClass: GqlConfigService,
      }),
      UsersModule,
      ApiCommonModule,
      AppointmentsModule,
      ClientsModule,
      MessagesModule,
      ServicesModule,
      MarketingModule,
    ];
    if (options.except && options.except.length > 0) {
      options.except.forEach((excludedModule) => {
        const index = imports.findIndex((module) => module === excludedModule);
        if (index !== -1) {
          imports.splice(index, 1);
        }
      });
    }
    return {
      controllers: [AppController],
      module: CommonModule,
      exports: [],
      providers: [
        AppService,
        AppResolver,
        UsersService,
        PasswordService,
        ResponseStatus,
        PrismaErrorCode,
        StatusCode,
        Messages,
        CommonService,
        JwtService,
        CommonException,
        ApiCommonService,
        AuthService,
        CommonResponse,
        AppointmentsService,
        ClientsService,
        MessagesService,
        ServicesService,
        MarketingService,
      ],
      imports,
    };
  }
}

@Module({
  imports: [
    CommonModule.forRoot({
      except: [UsersModule, ApiCommonModule],
    }),
    AuthModule,
    PassportModule.register({ session: true }),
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
  controllers: [],
})
export class UserAuthModule {}

@Module({
  imports: [CommonModule.forRoot()],
  controllers: [],
  providers: [],
})
export class AppModule {}
