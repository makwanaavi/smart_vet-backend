import { Resolver, Query, Args } from '@nestjs/graphql';
import { Message } from './Models/message.model';
import { GetMessageInput } from './dto/message.dto';
import { MessagesService } from './message.service';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../../common/middleware/gql-auth.guard';

@Resolver(() => Message)
export class MessagesResolver {
  constructor(private readonly messagesService: MessagesService) {}

  @Query(() => Message)
  @UseGuards(GqlAuthGuard)
  async getMessage(@Args('tenantId') { tenantId }: GetMessageInput) {
    return await this.messagesService.getMessage(tenantId);
  }
}
