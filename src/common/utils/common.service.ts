import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { Method, AxiosRequestConfig } from 'axios';
import { PrismaService } from 'nestjs-prisma';
import { APPLICATION_LANGUAGES, DEFAULT_LANGUAGE } from '../constants/language';
import {
  EmailServiceModel,
  MessageServiceModel,
} from '../models/message.model';
import AWS = require('aws-sdk');
import 'dotenv/config';
import {
  CommonException,
  CommonResponse,
  PrismaErrorCode,
  ResponseStatus,
  statusMessages,
} from './response-status';
import { Messages } from '../constants/messages';
import QRCode from 'qrcode';
import { createCanvas } from 'canvas';
import { S3Client } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { S3Config } from '../configs/config.interface';
import fs from 'fs';
import * as path from 'path';
AWS.config.update({ region: 'us-east-1' });
const emailClient = new AWS.SES({ apiVersion: '2010-12-01' });
import { JwtService } from '@nestjs/jwt';
const jwtService = new JwtService();
import puppeteer from 'puppeteer';
import nodemailer from 'nodemailer';
let getDefaultAttributeId: Array<number> = [];

@Injectable()
export class CommonService {
  constructor(
    readonly configService: ConfigService,
    readonly responseStatus: ResponseStatus,
    private readonly prisma: PrismaService,
    private readonly messages: Messages,
    private readonly commonException: CommonException,
    private readonly prismaErrorCode: PrismaErrorCode,
    private readonly commonResponse: CommonResponse,
  ) {}

  getLanguageContent = (languageCode = DEFAULT_LANGUAGE) => ({
    // ...require(`./../i18n/twilio/${languageCode}`),
    // ...require(`./../i18n/sms/${languageCode}`),
    ...require(`./../i18n/email-templates/${languageCode}`),
  });

  translate(languageCode = DEFAULT_LANGUAGE, key: string, values = []) {
    try {
      let currentLanguageCode = languageCode;
      if (!APPLICATION_LANGUAGES.includes(currentLanguageCode)) {
        currentLanguageCode = DEFAULT_LANGUAGE;
      }
      let content = this.getLanguageContent(currentLanguageCode);
      for (
        let i = 0, path = key.trim().split('.'), pathLength = path.length;
        i < pathLength;
        i += 1
      ) {
        content = content[path[i]];
      }
      for (let i = 0; i < values.length; i += 1) {
        const iteratedItem = values[i];
        if (typeof iteratedItem !== 'object') {
          content = content.split(`$${i + 1}`).join(values[i]);
        } else {
          const keys = Object.keys(iteratedItem);
          for (let j = 0; j < keys.length; j += 1) {
            content = content
              .split(`###${keys[j]}###`)
              .join(iteratedItem[`${keys[j]}`]);
          }
        }
      }
      return content;
    } catch (error) {
      return '';
    }
  }

  async callMessageMicroService({
    type,
    subType,
    receiverAddress,
    sendData,
    senderId,
    receiverId,
  }: MessageServiceModel) {
    try {
      const bodyData = {
        type,
        subType,
        receiverAddress,
        sendData,
        senderId,
        receiverId,
      };
      let responseData;
      const url = `${this.configService.get(
        'MESSAGE_MODULE_URL',
      )}${type}/${subType}`;

      await axios
        .post(url, { ...bodyData })
        .then((res) => {
          responseData = res;
        })
        .catch((err) => {
          throw new Error(err);
        });
      return responseData;
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  generateOTP = () => Math.floor(100000 + Math.random() * 900000);
  //region
  sendMail = async ({
    emailAddress,
    subject,
    html = '',
  }: EmailServiceModel) => {
    try {
      if (process.env.ENV) {
        const params = {
          Destination: {
            ToAddresses: emailAddress,
          },
          Message: {
            Body: {
              Html: {
                Charset: 'UTF-8',
                Data: html,
              },
            },
            Subject: {
              Charset: 'UTF-8',
              Data: subject,
            },
          },
          Source: `Quick Reviews ${this.configService.get(
            'AWS_EMAIL',
          )}` /* required */,
        };
        const response = await emailClient.sendEmail(params).promise();
        if (response?.MessageId) {
          return {
            status: HttpStatus.OK,
            message: this.responseStatus.success,
          };
        }
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.responseStatus.badRequest,
        };
      }
    } catch (error) {
      return {
        error: error,
        status: this.responseStatus.error,
        message: error.message,
      };
    }
  };

  async sendEmailUsingSMTP({ email, subject, text, html }) {
    try {
      // Create transporter
      const transporter = nodemailer.createTransport({
        host: 'email-smtp.ca-central-1.amazonaws.com',
        port: 587,
        secure: false, // STARTTLS
        auth: {
          user: this.configService.get('SMTP_USER') || '',
          pass: this.configService.get('SMTP_PASS') || '',
        },
      });
      const mailOptions = {
        from: 'info@vetwise.live',
        to: email,
        subject: subject,
        text: text,
        html: html,
      };
      const info = await transporter.sendMail(mailOptions);
      return {
        status: HttpStatus.OK,
        message: this.responseStatus.success,
        data: { messageId: info.messageId },
      };
    } catch (error) {
      return {
        error: error,
        status: this.responseStatus.error,
        message: error.message,
      };
    }
  }
  // Encode email in base64
  createEmail = async (to, subject, html, sendersEmail: string) => {
    try {
      const emailLines = [
        `From: ${process.env.OAUTH2_GMAIL_SENDER_NAME} <${sendersEmail}>`,
        `To: ${to}`,
        `Subject: ${subject}`,
        `MIME-Version: 1.0`,
        `Content-Type: text/html; charset="UTF-8"`,
        `Content-Transfer-Encoding: 7bit`,
        ``,
        html,
      ];

      const BufferData = Buffer.from(emailLines.join('\n'))
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
      return {
        status: HttpStatus.OK,
        message: this.responseStatus.success,
        data: BufferData,
      };
    } catch (error) {
      return {
        error: error,
        status: this.responseStatus.error,
        message: error.message,
      };
    }
  };
  // newRegion
  sleep(ms: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
  checkValidEmail(email: string) {
    try {
      return !!email
        ?.toLowerCase()
        ?.match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        );
    } catch (error) {
      return false;
    }
  }

  generateUniqueString() {
    return (Math.random() + 1).toString(36).substring(2);
  }
  generateUniqueStringWithTimestamp() {
    return `${(Math.random() + 1).toString(36).substring(2)}${Date.now()}`;
  }
  async getFullName(firstName: string, lastName: string) {
    return `${firstName || ''}` + ' ' + `${lastName || ''}`;
  }
  async createQr(dataForQRcode, center_image, width, cwidth) {
    try {
      const canvas = createCanvas(width, width);
      await QRCode.toCanvas(canvas, dataForQRcode, {
        errorCorrectionLevel: 'H',
        type: 'image/jpeg',
        margin: 1,
        width: width,
        // color: {
        //   dark: '#000000',
        //   light: '#ffffff',
        // },
      });
      // const ctx = canvas.getContext('2d');
      // const img = await loadImage(center_image);
      // const center = (width - cwidth) / 2;
      // ctx.drawImage(img, center, center, cwidth, cwidth);
      const readableStream = canvas.createPNGStream();
      //  binary/octet-stream pass only when you want to download a file
      if (readableStream) {
        const awsConfig = this.configService.get<S3Config>('s3');
        const uploadAws = await this.singleUploadStream(
          `${dataForQRcode}.png`,
          readableStream,
          awsConfig.quickReview,
          awsConfig.publicBucket,
          'binary/octet-stream',
          '7bit',
        );
        return uploadAws;
      }
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async singleUploadStream(
    fileName: string,
    fileStream: any,
    keyValue: string,
    bucketName: string,
    mimetype: string,
    encoding: string,
    isExactFileName?: boolean,
  ): Promise<any> {
    try {
      let s3BucketFileName = `${Math.floor(
        <any>new Date() / 1000,
      )}_${Math.floor(Math.random() * Math.floor(100))}.${this.getExtension(
        fileName,
      )}`;
      if (isExactFileName) {
        s3BucketFileName = fileName;
      }
      const key = `${keyValue}${s3BucketFileName}`;
      const s3 = new S3Client({
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      });
      const upload = await new Upload({
        client: s3,
        params: {
          ACL: 'public-read',
          Bucket: bucketName,
          Key: key,
          Body: fileStream,
          ContentType: mimetype,
          ContentEncoding: encoding,
        },
      });
      return await upload
        .done()
        .then((res: any) => {
          if (res?.$metadata.httpStatusCode === 200) {
            return {
              status: HttpStatus.OK,
              message: this.responseStatus.success,
              data: res.Location,
            };
          }
          return {
            status: HttpStatus.BAD_REQUEST,
            message: this.responseStatus.badRequest,
          };
        })
        .catch((error) => {
          throw error;
        });
    } catch (error) {
      if (error?.status === HttpStatus.PAYLOAD_TOO_LARGE) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.largeFileNotWork,
        };
      }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.responseStatus.badRequest,
      };
    }
  }
  getExtension = (fileName) => {
    const splittedName = fileName.split('.');
    return splittedName[splittedName.length - 1];
  };
  async base64Encode() {
    try {
      const configDirectory = path.resolve(process.cwd(), 'src/common/images');
      const getHappyReviewBufferData = fs.readFileSync(
        path.join(configDirectory, 'happy_review_favicon_green.png'),
        'base64',
      );
      return getHappyReviewBufferData;
    } catch (error) {
      return undefined;
    }
  }
  async parserTheNumber(number: any) {
    number = number.replace(/,/g, '');
    if (number.endsWith('K')) {
      return parseFloat(number) * 1000;
    } else if (number.endsWith('M')) {
      return parseFloat(number) * 1000000;
    } else {
      return parseFloat(number);
    }
  }
  async validateImage(image: any) {
    return new Promise((resolve, reject) => {
      const fileExtension = image?.split('.')?.pop()?.toLowerCase();
      const allowedExtensions = ['jpeg', 'jpg', 'png', 'gif', 'svg', 'webp'];
      if (!allowedExtensions.includes(fileExtension)) {
        const badRequest = new Error(this.messages.validImageUpload);
        badRequest['status'] = HttpStatus.BAD_REQUEST;
        return reject(badRequest);
      }
      return resolve(undefined);
    });
  }

  async validateVideo(video: any) {
    return new Promise((resolve, reject) => {
      const fileExtension = video?.split('.')?.pop()?.toLowerCase();
      const allowedExtensions = ['mp4', 'avi', 'mov'];
      if (!allowedExtensions.includes(fileExtension)) {
        const badRequest = new Error(this.messages.validVideoUpload);
        badRequest['status'] = HttpStatus.BAD_REQUEST;
        return reject(badRequest);
      }
      return resolve(undefined);
    });
  }
  async generateAccessTokenForPayment(
    payload: any,
    expiresIn: string,
  ): Promise<string> {
    return jwtService.sign(payload, {
      secret: process.env.PAYMENT_JWT_ACCESS_SECRET,
      expiresIn,
    });
  }

  public generateAccessToken(
    payload: { id: number },
    expiresIn: string,
  ): string {
    return jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn,
    });
  }
  isJsonString(str: any) {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  }
  async getDaysInYear(year) {
    try {
      if (!year) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.invalidParameters,
        };
      }
      return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
        ? 366
        : 365;
    } catch (error) {
      return {
        error: error,
        message: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }
  async makeAxiosCall(
    url: string,
    method: Method,
    data: any = null,
    headers: Record<string, string> = {},
    maxBodyLength?: number,
    params?: Record<string, string>,
    timeout?: number,
  ) {
    try {
      if (!url || !method) {
        return this.commonException.badRequest;
      }
      const requestData: AxiosRequestConfig = {
        url: url,
        method: method,
        headers: headers,
      };
      if (data) {
        requestData['data'] = data;
      }
      if (maxBodyLength) {
        requestData['maxBodyLength'] = maxBodyLength;
      }
      if (params) {
        requestData['params'] = params;
      }
      if (timeout) {
        requestData['timeout'] = timeout;
      }
      const response = await axios(requestData);
      if (response?.status === HttpStatus.OK && response?.data) {
        return {
          data: response.data,
          status: HttpStatus.OK,
          message: this.messages.success,
        };
      }
      if (response?.status === HttpStatus.OK) {
        return {
          data: response?.headers?.etag,
          status: HttpStatus.OK,
          message: this.messages.success,
        };
      }

      if (response?.status === HttpStatus.CREATED) {
        return {
          data: { linkedinPostId: response?.headers?.['x-linkedin-id'] },
          status: HttpStatus.CREATED,
          message: this.messages.success,
        };
      }
      return {
        data: null,
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.badRequest,
      };
    } catch (error) {
      const facebookError = error?.response?.data?.error;
      const googleError = facebookError?.details?.[0]?.errorDetails[0];
      // handle timeout error
      if (error?.code === 'ECONNABORTED') {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.timeOutReach,
        };
      }
      if (facebookError?.code === 190) {
        throw new HttpException(facebookError?.message, 190);
      }
      if (googleError?.code) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: googleError?.message || HttpStatus.BAD_REQUEST,
        };
      }
      if (error?.message?.includes('Invalid time value')) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.invalidDateFormat,
        };
      }
      const errorStatus = error?.response?.status;
      if (errorStatus) {
        return {
          status: HttpStatus.BAD_REQUEST,
          errorCode: facebookError?.code,
          message: statusMessages[errorStatus] || this.messages.badRequest,
          errorMessage:
            facebookError?.error_user_msg ||
            facebookError?.message ||
            error?.response?.data?.message,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  async htmlToPuppeteerImageBuffer(populatedHtml: string) {
    try {
      if (!populatedHtml) {
        return this.commonException.badRequest;
      }
      const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
      const page = await browser.newPage();
      await page.setContent(populatedHtml);
      await page.setViewport({ width: 675, height: 675 });
      const imageBuffer = await page.screenshot({ fullPage: true });
      await browser.close();
      if (imageBuffer) {
        return {
          data: imageBuffer,
          status: HttpStatus.OK,
          message: this.messages.success,
        };
      }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.badRequest,
      };
    } catch (error) {
      if (error?.message?.includes('Protocol error')) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.invalidHtml,
        };
      }
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
  /* cleanString function Cleans a string by removing "n/a" (case-insensitive), extra commas, and trimming whitespace.*/
  cleanString(address: string) {
    return (
      address
        ?.replace(/\b(n\/a|,)+\b/gi, '')
        .replace(/,\s*,|^\s*,|,\s*$/g, '')
        .trim() || ''
    );
  }
  async commonPrismaErrorHandler(errorCode: string) {
    if (typeof errorCode === 'string') {
      switch (errorCode?.trim()) {
        case 'P2002':
        case 'P2003':
        case 'P2025':
          return this.commonResponse.badRequest;
        default:
          return this.commonResponse.badRequest;
      }
    }
    return this.commonResponse.badRequest;
  }
  getLastDayOfMonth() {
    const lastDay = new Date(
      new Date().getFullYear(),
      new Date().getMonth() + 1,
      0,
    );
    return lastDay.getDate();
  }

  async getContactUsPhoneNumberByCountryId(countryId: number) {
    try {
      const countriesPhoneNumber: any = {
        1: process.env.QUICK_REVIEW_USA_PHONE_NUMBER,
        2: process.env.QUICK_REVIEW_IND_PHONE_NUMBER,
        //add for other countries here
      };
      if (countriesPhoneNumber[countryId]) {
        return {
          phoneNumber: countriesPhoneNumber[countryId],
          status: HttpStatus.OK,
          message: this.messages.success,
        };
      }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.countrySupportNotExist,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }

  async sendMailThroughMicroServices(payload: any, type: string) {
    try {
      const token = this.generateAccessToken({ id: 1 }, '180d');
      const notificationUrl = process.env.NOTIFICATION_SERVER_URL;
      if (payload && token && type && notificationUrl) {
        if (payload?.htmlData?.subject) {
          const subject = payload.htmlData?.subject;
          payload.htmlData.subject = `=?UTF-8?B?${Buffer.from(subject).toString('base64')}?=`;
        }
        const res: any = await axios({
          url: `${notificationUrl}${type}`,
          method: 'post',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          data: payload,
        });
        if (res.status === HttpStatus.OK) {
          return {
            data: res?.data,
            status: HttpStatus.OK,
            message: this.messages.success,
          };
        }
        return {
          status: HttpStatus.BAD_REQUEST,
          message: this.messages.badRequest,
        };
      }
      return {
        status: HttpStatus.BAD_REQUEST,
        message: this.messages.badRequest,
      };
    } catch (error) {
      return {
        error: error,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message,
      };
    }
  }
}
