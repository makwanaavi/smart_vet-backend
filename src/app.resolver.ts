import { UseGuards } from '@nestjs/common';
import { Resolver, Query } from '@nestjs/graphql';
import { GqlAuthGuard } from './common/middleware/gql-auth.guard';
import { RoleGuard } from './common/middleware/role-auth.guard';
import { Roles } from './common/decorators/roles.decorator';
import { RolesEnum } from './common/decorators/roles.enum';

@Resolver()
export class AppResolver {
  @Query(() => String)
  helloWorld(): string {
    return 'Hello World!';
  }
}
