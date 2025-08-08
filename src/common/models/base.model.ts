import { Field, ObjectType, InputType, ArgsType } from '@nestjs/graphql';

@ObjectType({ isAbstract: true })
export abstract class BaseModel {
  @Field({ nullable: true })
  id?: number;
  @Field()
  cts?: Date;
  @Field()
  uts?: Date;
}

@ObjectType({ isAbstract: true })
export abstract class UserBaseModel {
  @Field({ nullable: true })
  id?: string;
  @Field()
  cts?: Date;
  @Field()
  uts?: Date;
}

export abstract class BaseModel1 {
  @Field({ nullable: true })
  id?: string;
  @Field()
  cts?: Date;
  @Field()
  uts?: Date;
}
@InputType()
@ArgsType()
export abstract class BaseInput {
  @Field({ nullable: true })
  id?: number;
}
