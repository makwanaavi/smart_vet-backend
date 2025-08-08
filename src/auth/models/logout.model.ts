import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Logout {
  @Field({ nullable: true })
  message?: string;
  @Field()
  status: boolean;
}
