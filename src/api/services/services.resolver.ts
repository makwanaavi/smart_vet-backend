import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { ServicesService } from './services.service';
import { Services, ServicesCategory } from './models/services.model';
import {
  GetServicesInput,
  GetServicesCategoryInput,
  AddServiceCategoryInput,
  updateServicesCategoryInput,
  AddServiceInput,
  updateServicesInput,
} from './dto/services.dto';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';

@Resolver(() => Services)
export class ServicesResolver {
  constructor(private readonly servicesService: ServicesService) {}

  @Query(() => Services)
  @UseGuards(GqlAuthGuard)
  async getServices(@Args() { tenantId }: GetServicesInput) {
    return await this.servicesService.getServices(tenantId);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async addServices(@Args() input: AddServiceInput) {
    return await this.servicesService.addServices(input);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async updateServices(@Args() input: updateServicesInput) {
    return await this.servicesService.updateServices(input);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async deleteServices(@Args('id') id: string) {
    return await this.servicesService.deleteServices(id);
  }

  @Query(() => ServicesCategory)
  @UseGuards(GqlAuthGuard)
  async getServicesCategory(@Args() { tenantId }: GetServicesCategoryInput) {
    return await this.servicesService.getServicesCategory(tenantId);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async addServicesCategory(@Args() input: AddServiceCategoryInput) {
    return await this.servicesService.addServicesCategory(input);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async updateServicesCategory(@Args() input: updateServicesCategoryInput) {
    return await this.servicesService.updateServicesCategory(input);
  }

  @Mutation(() => Services)
  @UseGuards(GqlAuthGuard)
  async deleteServicesCategory(@Args('id') id: string) {
    return await this.servicesService.deleteServicesCategory(id);
  }
}
