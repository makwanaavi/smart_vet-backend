import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ErrorInterceptorMail } from '../../middleware/interceptor.error.mail';
import { CommonService } from '../../common/utils/common.service';

@Injectable()
export class SendBusinessQrCodeInterceptor implements NestInterceptor {
  constructor(
    private readonly commonService: CommonService,
    private readonly errorInterceptorMail: ErrorInterceptorMail,
  ) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(tap(async (response) => {}));
  }
}
