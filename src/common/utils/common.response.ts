import { Field, ObjectType } from '@nestjs/graphql';
import { BaseModel } from '../models/base.model';

@ObjectType({ isAbstract: true })
export abstract class CommonResponse extends BaseModel {
  @Field()
  message: string;
  @Field()
  status: number;
  @Field({ nullable: true })
  errorCode: number;
  @Field({ nullable: true })
  errorMessage: string;
}
