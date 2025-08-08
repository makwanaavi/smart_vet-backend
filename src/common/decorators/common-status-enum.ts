import { registerEnumType } from '@nestjs/graphql';

export enum PublishStatus {
  request_status = 'request',
  published_status = 'published',
}
export enum BusinessRolesMappingStatus {
  accepted = 'accepted',
  rejected = 'rejected',
}

export enum OpenInfoStatusGoogleBusiness {
  openUnspecified = 'OPEN_FOR_BUSINESS_UNSPECIFIED',
  open = 'OPEN',
  closePermanently = 'CLOSED_PERMANENTLY',
  closeTemp = 'CLOSED_TEMPORARILY',
}
