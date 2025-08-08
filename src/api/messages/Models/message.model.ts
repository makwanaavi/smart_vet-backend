import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CommonResponse } from '../../../common/utils/common.response';

@ObjectType()
export class MessageData {
  @Field({ nullable: true })
  id: string;
  @Field(() => Int, { nullable: true })
  tenant_id: number;
  @Field({ nullable: true })
  thread_id: string;
  @Field({ nullable: true })
  body: string;
  @Field({ nullable: true })
  written_by: string;
  @Field(() => Int, { nullable: true })
  is_read: number;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
}

@ObjectType()
export class Message extends CommonResponse {
  @Field({ nullable: true })
  data: MessageData;
}
