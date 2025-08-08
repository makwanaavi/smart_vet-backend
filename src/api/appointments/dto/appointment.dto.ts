import { InputType, Field, Int, ObjectType, ArgsType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
@ArgsType()
export class GetAppointmentInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
}

@InputType()
@ArgsType()
export class GetScheduleInput {
  @Field()
  @IsNotEmpty()
  tenantId: number;
}
