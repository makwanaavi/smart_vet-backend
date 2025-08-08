import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { ErrorInterceptorMail } from '../../../middleware/interceptor.error.mail';
import { CommonService } from '../../../common/utils/common.service';

@Injectable()
export class SendCampaignMessagesInterceptor implements NestInterceptor {
  constructor(
    private readonly commonService: CommonService,
    private readonly errorInterceptorMail: ErrorInterceptorMail,
  ) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(tap(async (data) => {}));
  }
}
