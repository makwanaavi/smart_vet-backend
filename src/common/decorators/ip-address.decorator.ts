import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const UserIpAddress = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =>
    GqlExecutionContext.create(ctx).switchToHttp().getNext().req.headers[
      'x-forwarded-for'
    ] ||
    GqlExecutionContext.create(ctx).switchToHttp().getNext().req.connection
      .remoteAddress,
);
