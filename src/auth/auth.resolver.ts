import { Resolver, Mutation, Args, Query, Context } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import {
  Auth,
  CommonEncryptedData,
  PromotionUserAuth,
} from './models/auth.model';
import {
  ConvertDemoToRealDto,
  DeleteAccountByUserDto,
  Input,
  LoginInput,
  SendOtpForPromotionUserLogin,
  VerifyOtpForDeleteAccountDto,
  VerifyOtpForPromotionUserLogin,
  forgetPasswordDto,
  signupAgentDto,
} from './dto/login.input';
import { HttpStatus, UseInterceptors, UseGuards } from '@nestjs/common';
import {
  CheckEmailUserName,
  UserDetails,
  verifyDetails,
  User,
} from '../api/users/models/user.model';
import { GqlAuthGuard } from '../common/middleware/gql-auth.guard';
import { UserEntity } from '../common/decorators/user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleGuard } from '../common/middleware/role-auth.guard';
import { Messages } from '../common/constants/messages';
import { UsersService } from '../api/users/users.service';
import { DataDecryptionInterceptor } from './auth.interceptor';
import { CommonResponse } from '../common/utils/common.response';
import {
  PhoneNumberObjectV1,
  SendOTPOnEmailInput,
  SignupInput,
} from './dto/signup.input';
import { SendBusinessQrCodeInterceptor } from './interceptors/sendqrcode-interceptor';
import { RefreshTokenInput } from './dto/refresh-token.input';
import { RolesEnum } from '../common/decorators/roles.enum';
import { CommonService } from '../common/utils/common.service';
import { GqlThrottlerGuard } from '../common/middleware/throttler-guard';

@Resolver(() => Auth)
export class AuthResolver {
  constructor(
    private readonly auth: AuthService,
    private readonly messages: Messages,
    private usersService: UsersService,
    private common: CommonService,
  ) {}

  @Mutation(() => Auth)
  async signup(@Args() signUpdata: SignupInput, @Context() context: any) {
    const req = context.req;
    // Common headers where frontend URL appears
    const origin = req.headers.origin;
    const referer = req.headers.referer;

    console.log('Origin:', origin);
    console.log('Referer:', referer);

    const originUrl = origin || referer || null;
    console.log('originUrl ---- ', originUrl);
    return await this.auth.signup(signUpdata);
  }

  @Mutation(() => Auth)
  @UseGuards(GqlThrottlerGuard)
  @UseInterceptors(DataDecryptionInterceptor)
  async login(@Args() data: LoginInput, @Context() context: any) {
    return await this.auth.login(data);
  }

  @Mutation(() => CommonResponse)
  async forgotPassword(@Args() data: forgetPasswordDto) {
    return await this.auth.forgotPassword(data);
  }

  @Mutation(() => verifyDetails)
  async verifyToken(@Args() { token }: RefreshTokenInput) {
    return await this.auth.verifyToken(token);
  }
}
