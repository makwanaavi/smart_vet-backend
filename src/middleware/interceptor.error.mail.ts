import { HttpStatus, Injectable } from '@nestjs/common';
import { CommonService } from '../common/utils/common.service';
const env = process.env.ENV || 'uat';

@Injectable()
export class ErrorInterceptorMail {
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
      if (process.env.ENV) {
        await this.commonService.sendMailThroughMicroServices(
          {
            email: mailId.split(','),
            htmlData: {
              subject: 'Quick Review:' + env + '-' + mailOptions.subject,
              html: mailOptions.html,
            },
          },
          'email/errorMail',
        );
      }
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
        error: error,
      };
    }
  };
}
