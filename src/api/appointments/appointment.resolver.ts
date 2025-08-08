import { Resolver, Query, Args } from '@nestjs/graphql';
import { AppointmentsService } from './appointment.service';
import { Appointment, Schedule } from './models/appointment.model';
import { GetAppointmentInput, GetScheduleInput } from './dto/appointment.dto';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';

@Resolver(() => Appointment)
export class AppointmentsResolver {
  constructor(private appointmentsService: AppointmentsService) {}

  @Query(() => Appointment)
  @UseGuards(GqlAuthGuard)
  async getAppointment(@Args('tenantId') { tenantId }: GetAppointmentInput) {
    return await this.appointmentsService.getAppointment(tenantId);
  }

  @Query(() => Schedule)
  @UseGuards(GqlAuthGuard)
  async getSchedule(@Args('tenantId') { tenantId }: GetScheduleInput) {
    return await this.appointmentsService.getSchedule(tenantId);
  }
}
