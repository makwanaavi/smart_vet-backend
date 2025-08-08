import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { MarketingService } from './marketing.service';
import { Coupons, Analitics, SocialMedia } from './models/marketing.model';
import {
  GetCouponInput,
  AddCouponsInput,
  updateCouponsInput,
  GetAnaliticsInput,
  AddAnaliticsInput,
  AddSocialMediaInput,
} from './dto/marketing.dto';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';

@Resolver(() => Coupons)
export class MarketingResolver {
  constructor(private readonly marketingService: MarketingService) {}

  @Query(() => Coupons)
  @UseGuards(GqlAuthGuard)
  async getCoupons(
    @Args()
    { tenantId, pageNumber, pageSize, sortBy, sortOrder }: GetCouponInput,
  ) {
    return await this.marketingService.getCoupons(
      tenantId,
      pageNumber,
      pageSize,
      sortBy,
      sortOrder,
    );
  }

  @Mutation(() => Coupons)
  @UseGuards(GqlAuthGuard)
  async addCoupons(@Args() input: AddCouponsInput) {
    return await this.marketingService.addCoupons(input);
  }

  @Mutation(() => Coupons)
  @UseGuards(GqlAuthGuard)
  async updateCoupons(@Args() input: updateCouponsInput) {
    return await this.marketingService.updateCoupons(input);
  }

  @Mutation(() => Coupons)
  @UseGuards(GqlAuthGuard)
  async deleteCoupons(@Args('id') id: string) {
    return await this.marketingService.deleteCoupons(id);
  }

  @Query(() => Analitics)
  @UseGuards(GqlAuthGuard)
  async getAnalitics(@Args() { tenantId }: GetAnaliticsInput) {
    return await this.marketingService.getAnalitics(tenantId);
  }

  @Mutation(() => Analitics)
  @UseGuards(GqlAuthGuard)
  async saveAnalitics(@Args() input: AddAnaliticsInput) {
    return await this.marketingService.saveAnalitics(input);
  }

  @Query(() => SocialMedia)
  @UseGuards(GqlAuthGuard)
  async getSocialMedia(@Args() { tenantId }: GetAnaliticsInput) {
    return await this.marketingService.getSocialMedia(tenantId);
  }

  @Mutation(() => Analitics)
  @UseGuards(GqlAuthGuard)
  async saveSocialMedia(@Args() input: AddSocialMediaInput) {
    return await this.marketingService.saveSocialMedia(input);
  }
}
