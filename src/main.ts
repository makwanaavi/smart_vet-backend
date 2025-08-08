import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { PrismaClientExceptionFilter } from 'nestjs-prisma';
import { AppModule, UserAuthModule } from './app.module';
import type { CorsConfig, NestConfig } from './common/configs/config.interface';
import { graphqlUploadExpress } from 'graphql-upload';
import { ErrorsInterceptor } from './middleware/error.interceptor';
import { CommonService } from './common/utils/common.service';
import { HttpErrorFilter } from './common/middleware/all-exceptions.filter';
import { Messages } from './common/constants/messages';
import * as admin from 'firebase-admin';
import express, { urlencoded, json } from 'express';

async function bootstrap() {
  await initServer(UserAuthModule, process.env.AUTH || 3000, 'Auth');
  await initServer(AppModule, process.env.API || 3001, 'API');
}
async function initServer(module: any, port: any, name: string) {
  // API Serve
  const app = await NestFactory.create(module, {
    // logger: false,
  });

  app.use(urlencoded({ extended: true, limit: '50mb' }));
  app.use(
    json({
      limit: '50mb',
      verify(req, res, buffer: Buffer) {
        // if (req.url === '/webhook' && Buffer.isBuffer(buffer)) {
        //   req.rawBody = Buffer.from(buffer);
        // }
        return true;
      },
    }),
  );
  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );
  // enable shutdown hook
  app.enableShutdownHooks();
  // Prisma Client Exception Filter for unhandled exceptions
  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(
    new PrismaClientExceptionFilter(httpAdapter),
    new HttpErrorFilter(new Messages()),
  );
  const commonService = app.get(CommonService);
  const configService = app.get(ConfigService);
  const nestConfig = configService.get<NestConfig>('nest');
  const corsConfig = configService.get<CorsConfig>('cors');
  app.useGlobalInterceptors(new ErrorsInterceptor(commonService));
  // Cors
  if (corsConfig.enabled) {
    app.enableCors({
      origin: '*',
    });
  }
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(
    '/graphql',
    graphqlUploadExpress({ maxFiles: 10, maxFileSize: 61000000 }),
  );
  await app.listen(port || nestConfig.port).then(() => {
    console.log(name + ' Server running on port:' + port);
  });
}
export default admin;
bootstrap();
