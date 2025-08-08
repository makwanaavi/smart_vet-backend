import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CommonResponse } from '../../../common/utils/common.response';

@ObjectType()
export class AppointmentData {
  @Field()
  id: string;
  @Field(() => Int)
  tenant_id: number;
  @Field({ nullable: true })
  consultation_id?: string;
  @Field({ nullable: true })
  starts_at?: Date;
  @Field({ nullable: true })
  ends_at?: Date;
  @Field({ nullable: true })
  has_sent_reminder: number;
  @Field({ nullable: true })
  has_sent_request_reminder: number;
  @Field({ nullable: true })
  created_at?: Date;
  @Field({ nullable: true })
  updated_at?: Date;
  @Field({ nullable: true })
  canceled_at?: Date;
  @Field({ nullable: true })
  deleted_at?: Date;
  @Field({ nullable: true })
  professional_id?: string;
  @Field({ nullable: true })
  request_expires_at?: Date;
  @Field({ nullable: true })
  reserved_at?: Date;
  @Field({ nullable: true })
  reserved_by?: string;
}

@ObjectType()
export class Appointment extends CommonResponse {
  @Field({ nullable: true })
  data: AppointmentData;
}

@ObjectType()
export class ScheduleData {
  @Field(() => Int, { nullable: true })
  id?: number;
  @Field({ nullable: true })
  professional_id: string;
  @Field(() => Int, { nullable: true })
  tenant_id?: number;
  @Field(() => Int, { nullable: true })
  provider_id?: number;
  @Field({ nullable: true })
  type: string;
  @Field({ nullable: true })
  weekday: string;
  @Field({ nullable: true })
  date?: string;
  @Field({ nullable: true, name: 'from_time' })
  from?: string; // e.g., "09:00:00"
  @Field({ nullable: true, name: 'to_time' })
  to?: string; // e.g., "09:00:00"
  @Field(() => Int, { nullable: true })
  is_available?: number;
  @Field({ nullable: true })
  created_at?: string;
  @Field({ nullable: true })
  updated_at?: string;
}

@ObjectType()
export class Schedule extends CommonResponse {
  @Field(() => [ScheduleData], { nullable: true })
  data: ScheduleData[];
  @Field(() => Int, { nullable: true })
  totalCount?: number;
}
