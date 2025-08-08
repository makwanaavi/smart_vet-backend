import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ErrorInterceptorMail } from '../../../middleware/interceptor.error.mail';
import { UsersService } from '../users.service';
@Injectable()
export class UsersInterceptor implements NestInterceptor {
  constructor(
    private errorInterceptorMail: ErrorInterceptorMail,
    private readonly usersService: UsersService,
  ) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      tap((response) => {
        if (response?.data) {
          const getResolver = context.switchToHttp()['args'][3]['fieldName'];
        }
      }),
    );
  }
}
