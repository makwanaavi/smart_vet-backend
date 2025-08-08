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
import { AuthService } from '../auth.service';
import { UsersService } from '../../api/users/users.service';

@Injectable()
export class FlowAuthInterceptor implements NestInterceptor {
  constructor(
    private readonly commonService: CommonService,
    private readonly errorInterceptorMail: ErrorInterceptorMail,
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    return next.handle().pipe(
      tap(async (response) => {
        if (
          response?.status === HttpStatus.OK &&
          response?.user &&
          response?.user?.firstName &&
          response?.user?.lastName &&
          response?.user?.id
        ) {
        }
      }),
    );
  }
}
