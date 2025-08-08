import { HttpStatus } from '@nestjs/common';
import { Messages } from '../constants/messages';

export class ResponseStatus {
  success = 'Success';
  fail = 'Fail';
  error = 'Error';
  unauthorized = 'Unauthorized';
  notFound = 'Not found';
  badRequest = 'Bad request';
  httpTooManyRequests = 'Too many request';
  emailAddressNotExists = 'Email address not exists';
  dataNotFound = 'Data not found';
  emailAddressAlreadyExists = 'Email address already exists';
  requestAlreadyExists = 'You have already requested';
  emailSendFail = 'Email Send Fail';
  emailVerificationSuccess = 'Email verification success';
  userAlreadyExists = 'User already exists';
  categoryAlreadyExists = 'Category already exists';
  mailSentSuccessfully = 'Mail sent successfully';
  invalidParams = 'invalid parameter';
  pollOptionRemoved = 'poll option removed';
  pollOptionChanged = 'poll option changed';
  pollOptionAdded = 'poll option added';
  quantityStockError = 'Selling stocks are more than the purchased stocks';
  notSupportedForCountry = 'Not supported for this country';
  quantityError = 'This stocks is not purchased by you';
  usersAlreadyBlocked = 'User already blocked';
  alreadyReported = 'Already reported on this user';
  recordCannotUpdated = 'This record cannot updated';
  recordCannotDeleted = 'This record cannot deleted';
  nameAlreadyExists = 'Name already exists';
  invalidMobileNumber = 'Invalid Mobile Number';
  AppleIdAlreadyExists = 'Apple ID already exists';
  invalidPassword = 'Invalid password';
  accountDeleted = 'Account has already been deleted.';
  deleteAccountMessage =
    'Thank you for providing your information. We will reach out to you for verification purposes in order to continue with your account deletion.';
  domainAlreadyExisted = 'Domain Already Existed';
  unAuthorizedToken = 'Unauthorized token';
  invalidCountryCode = 'Invalid Country Code';
  phoneNumberAlreadyExists = 'Phone Number already exists';
  userNameAlreadyExists = 'User Name already exists';
  invalidUserName = 'Invalid User Name';
  yelpInvalidLocation = 'Please provide a valid location';
}

export class StatusCode {
  success = '200';
  error = '500';
  notFound = '404';
  unauthorized = '401';
  conflict = '409';
  created = '201';
  bad = '400';
  noContent = '204';
}

export class PrismaErrorCode {
  uniqueConstraintFailed = 'P2002';
  foreignKeyConstraintFailed = 'P2003';
  updateConstraintFailed = 'P2025';
}

const responseStatus = new ResponseStatus();

const messages = new Messages();
export class CommonException {
  badRequest = {
    message: responseStatus.invalidParams,
    status: HttpStatus.BAD_REQUEST,
  };
  invalidParam = {
    message: responseStatus.invalidParams,
    status: HttpStatus.BAD_REQUEST,
  };
  notFound = {
    status: HttpStatus.OK,
    message: messages.notFound,
  };
}

export class CommonResponse {
  success = {
    status: HttpStatus.OK,
    message: messages.success,
  };
  badRequest = {
    status: HttpStatus.BAD_REQUEST,
    message: messages.badRequest,
  };
  notFound = {
    status: HttpStatus.OK,
    message: messages.notFound,
  };
  invalidParam = {
    status: HttpStatus.BAD_REQUEST,
    message: messages.invalidParameters,
  };
  metaSessionExpired = {
    status: 190,
    message: messages.sessionIsExpired,
  };
  someThingWentWrong = {
    status: HttpStatus.BAD_REQUEST,
    message: messages.someThingWentWrong,
  };
  refreshAndTryAgain = {
    status: HttpStatus.BAD_REQUEST,
    message: messages.refreshAndTryAgain,
  };
}

export const statusMessages = {
  [HttpStatus.TOO_MANY_REQUESTS]: messages.limitExceeded,
  [HttpStatus.NOT_FOUND]: messages.invalidUrl,
  [HttpStatus.GATEWAY_TIMEOUT]: messages.badRequest,
  [HttpStatus.BAD_GATEWAY]: messages.badRequest,
  [HttpStatus.FORBIDDEN]: messages.badRequest,
  [HttpStatus.BAD_REQUEST]: messages.badRequest,
  [HttpStatus.UNAUTHORIZED]: messages.unauthorized,
  [HttpStatus.SERVICE_UNAVAILABLE]: messages.badRequest,
};

export const botReplyProxy = {
  connect_with_sales:
    'Great! Before I connect you with our sales team, could you please share your name and contact number?',
  thanks_reply_after_lead_form_submit:
    'Thank you, $$userName$$! Our sales team will get in touch with you shortly.',
  chat_bot_service_unavailable:
    'The chatbot service is currently unavailable. Please try again later.',
};
