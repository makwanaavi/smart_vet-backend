import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { ClientsService } from './client.service';
import {
  Client,
  ClientDetailsById,
  Address,
  Professional,
  Clinic,
  StatusData,
} from './models/client.model';
import {
  GetClientInput,
  GetClientDetailsInput,
  GetAddressInput,
  GetProfessionalInput,
  GetClinicInput,
  AddClientInput,
  UpdateClientInput,
  updateStatusInput,
} from './dto/client.dto';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';

@Resolver(() => Client)
export class ClientsResolver {
  constructor(private readonly clientsService: ClientsService) {}

  @Query(() => Client)
  @UseGuards(GqlAuthGuard)
  async getClient(
    @Args() { tenantId, isDeleted, pageNumber, pageSize }: GetClientInput,
  ) {
    return await this.clientsService.getClient(
      tenantId,
      isDeleted,
      pageNumber,
      pageSize,
    );
  }

  @Query(() => ClientDetailsById)
  @UseGuards(GqlAuthGuard)
  async getClientDetailsById(@Args() { id }: GetClientDetailsInput) {
    return await this.clientsService.getClientDetailsById(id);
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async updateClient(@Args() input: UpdateClientInput) {
    return await this.clientsService.updateClient(input);
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async deleteClientById(@Args() { id }: GetClientDetailsInput) {
    return await this.clientsService.deleteClientById(id);
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async restoreClient(@Args() { id }: GetClientDetailsInput) {
    return await this.clientsService.restoreClient(id);
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async addClient(@Args() input: AddClientInput) {
    return await this.clientsService.addClient(input);
  }

  @Query(() => Address)
  @UseGuards(GqlAuthGuard)
  async getAddresses(@Args() { tenantId }: GetAddressInput) {
    return await this.clientsService.getAddresses(tenantId);
  }

  @Query(() => Professional)
  @UseGuards(GqlAuthGuard)
  async getProfessional(@Args() { tenantId }: GetProfessionalInput) {
    return await this.clientsService.getProfessional(tenantId);
  }

  @Query(() => Clinic)
  @UseGuards(GqlAuthGuard)
  async getClinics(@Args() { tenantId }: GetClinicInput) {
    return await this.clientsService.getClinics(tenantId);
  }

  @Mutation(() => StatusData)
  @UseGuards(GqlAuthGuard)
  async updateNotificationStatus(@Args() input: updateStatusInput) {
    return await this.clientsService.updateNotificationStatus(input);
  }
}
