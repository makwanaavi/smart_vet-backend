import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';

const dailyRequestStore = new Map<string, { count: number; date: string }>();

@Injectable()
export class DailyLimitGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const gqlContext = ctx.getContext();
    const req = gqlContext.req;

    const userKey = req.user?.id || req.ip;

    const today = new Date().toISOString().slice(0, 10);
    const record = dailyRequestStore.get(userKey);

    if (!record || record.date !== today) {
      dailyRequestStore.set(userKey, { count: 1, date: today });
      return true;
    }

    if (record.count >= 20) {
      throw new HttpException(
        'Daily request limit exceeded (20 per day)',
        HttpStatus.BAD_REQUEST,
      );
    }

    record.count += 1;
    dailyRequestStore.set(userKey, record);

    return true;
  }
}
