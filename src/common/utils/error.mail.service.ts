import { HttpStatus, Injectable } from '@nestjs/common';
import { CommonService } from './common.service';
const env = process.env.ENV || 'uat';

@Injectable()
export class ErrorMailService {
  constructor(private commonService: CommonService) {}
  sendInterceptorErrorMail = async (
    name: string,
    message: string,
    funName: string,
  ) => {
    try {
      const mailOptions = {
        subject: name,
        html: await this.commonService.translate(
          'en',
          'emailTemplates.errorMail',
          [
            {
              query: `${funName}`,
              msg: `${message}`,
            },
          ],
        ),
      };
      const mailId = await this.commonService.configService.get('errorEmailId');

      await this.commonService.sendMail({
        emailAddress: mailId.split(','),
        subject: 'Quick Review:' + env + '-' + mailOptions.subject,
        html: mailOptions.html,
      });
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
        error: error,
      };
    }
  };
}
