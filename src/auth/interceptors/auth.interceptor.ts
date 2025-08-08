import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ErrorInterceptorMail } from '../../middleware/interceptor.error.mail';
import { CommonService } from '../../common/utils/common.service';

@Injectable()
export class SendQRMailInterceptor implements NestInterceptor {
  constructor(
    private readonly commonService: CommonService,
    private readonly errorInterceptorMail: ErrorInterceptorMail,
  ) {}
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    return next.handle().pipe(
      tap(async (response) => {
        const getResolver = context.switchToHttp()['args'][3]['fieldName'];
      }),
    );
  }
}
