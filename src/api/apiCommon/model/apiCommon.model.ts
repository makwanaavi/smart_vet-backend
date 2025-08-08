import { Field, Float, ObjectType } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';
import { CommonResponse } from '../../../common/utils/common.response';
import { BaseModel } from '../../../common/models/base.model';

@ObjectType()
class CountriesData {
  @Field()
  id: number;
  @Field()
  name: string;
  @Field()
  isActive: boolean;
  @Field()
  cts: Date;
  @Field()
  countryCode: number;
  @Field()
  isoCode: string;
  @Field()
  flag: string;
}

@ObjectType()
export class CountriesModel extends CommonResponse {
  @Field(() => [CountriesData], { nullable: true })
  data: CountriesData[];
}
