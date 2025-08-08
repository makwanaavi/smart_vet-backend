import { CommonResponse } from '../../common/utils/common.response';

export interface AuthInterface {
  sendOtpOnEmailAsync?(email: string): Promise<CommonResponse>;
  clientUserSendOtp?(
    countryCode: string,
    mobileNumber: number,
    otp: number,
  ): Promise<CommonResponse>;
}

export interface DeviceIdUpsert {
  deviceId: string;
  userId: number;
}
