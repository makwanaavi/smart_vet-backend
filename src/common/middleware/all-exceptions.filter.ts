import {
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { Messages } from '../constants/messages';

@Catch()
export class HttpErrorFilter implements ExceptionFilter, GqlExceptionFilter {
  constructor(private readonly messages: Messages) {}
  catch(exception: any) {
    const status = exception.getStatus
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
    const exaption = {
      status: status,
      message: '',
    };
    switch (status) {
      case 429:
        exaption.message = this.messages.tooManyRequests;
        break;

      default:
        exaption.message =
          exception?.response?.message?.toString() || exception?.message;
        break;
    }
    if (status) {
      return exaption;
    }
  }
}
