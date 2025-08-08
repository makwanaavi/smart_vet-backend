import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CommonService } from '../common/utils/common.service';
const env = process.env.ENV || 'uat';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  constructor(private readonly commonService: CommonService) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const startTime: any = new Date();
    return next.handle().pipe(
      tap(async (error) => {
        const mailId =
          await this.commonService.configService.get('errorEmailId');
        try {
          const endTime: any = new Date();
          const getQuery = await context.switchToHttp().getNext();
          const apiName = await context.getHandler();
          const fileExists =
            await getQuery?.req?.body.variables?.file?.file?.filename;
          if (fileExists) {
            getQuery.req.body.variables.file = null;
          }
          const loggerData: any = {
            rawHeaders: getQuery?.req?.rawHeaders,
            ip: getQuery?.req?.ip,
            method: getQuery?.req?.method,
            body: JSON.stringify(getQuery?.req?.body),
            requestUrl:
              getQuery?.req?.headers?.host + getQuery?.req?.originalUrl,
            query: getQuery?.req?.body?.query,
            timeTaken: (endTime - startTime) / 1000,
            statusCode: getQuery?.res?.statusCode,
            statusMessage: getQuery?.res?.statusMessage || '',
            api: apiName?.name,
          };
          // await prismaWarehouse.backend_logger.create({
          //   data: {
          //     logger: loggerData,
          //   },
          // });
          if (error) {
            let mailOptions;
            if (
              error.status === HttpStatus.INTERNAL_SERVER_ERROR &&
              JSON.stringify(error?.error) != JSON.stringify({})
            ) {
              mailOptions = {
                subject: `${apiName.name}`,
                html: await this.commonService.translate(
                  'en',
                  'emailTemplates.errorMail',
                  [
                    {
                      query: `body:${JSON.stringify(
                        getQuery?.['req']?.['body'],
                      )},
                            user:${JSON.stringify(
                              getQuery?.['req']?.['user'],
                            )}`,
                      msg: `${JSON.stringify(error?.error)}`,
                    },
                  ],
                ),
              };
              if (process.env.ENV) {
                await this.commonService.sendMailThroughMicroServices(
                  {
                    email: mailId.split(','),
                    htmlData: {
                      subject:
                        'Quick Review:' + env + '-' + mailOptions.subject,
                      html: mailOptions.html,
                    },
                  },
                  'email/errorMail',
                );
              }
            }
          }
        } catch (error) {
          if (process.env.ENV) {
            if (error?.code === 'P1001') {
              return undefined;
            } else {
              await this.commonService.sendMailThroughMicroServices(
                {
                  email: mailId.split(','),
                  htmlData: {
                    subject: 'Quick Review:' + env + '-' + `ErrorsInterceptor`,
                    html: error.message,
                  },
                },
                'email/errorMail',
              );
            }
          }
          return {
            error: error,
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            message: error.message,
          };
        }
      }),
    );
  }
}
