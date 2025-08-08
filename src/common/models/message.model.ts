import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MessageServiceModel {
  type: string;
  subType: string;
  receiverAddress: string[];
  sendData: any;
  senderId?: string;
  receiverId: string;
}

@ObjectType()
export class EmailServiceModel {
  emailAddress: any;
  subject: any;
  html: any;
}

@ObjectType()
export class EmailServiceAdapterModel {
  subject: any;
  html: any;
}

@ObjectType()
export class CommonGmailFunctionToEmailModel {
  emailAddress: any;
  subject: any;
  html: any;
  senderMailId: string;
  senderPassword: string;
}

@ObjectType()
export class CommonBrevoFunctionToEmailModel {
  emailAddress: any;
  subject: any;
  html: any;
  senderMailId: string;
  user: string;
  pass: string;
  from: string;
  host: string;
  port: number;
}
