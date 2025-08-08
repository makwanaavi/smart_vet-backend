import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { ConfigService } from '@nestjs/config';
import * as logger from '../common/logger/logger';
import axios from 'axios';
import { Messages } from '../common/constants/messages';

@Injectable()
export class DataDecryptionInterceptor implements NestInterceptor {
  constructor(private readonly message: Messages) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const configService = new ConfigService();
    const privateKey = configService.get('CRYPTO_JS_KEY');
    const whatsAppPrivateKey = configService.get('WHATSAPP_CRYPTO_JS_KEY');
    const whatsAppPrivateIVKey = configService.get('WHATSAPP_CRYPTO_JS_IV_KEY');
    return next.handle().pipe();
  }
}
