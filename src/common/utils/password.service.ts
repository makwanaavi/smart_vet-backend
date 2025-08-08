import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { hash, compare } from 'bcrypt';
import { SecurityConfig } from 'src/common/configs/config.interface';
import { Messages } from 'src/common/constants/messages';

@Injectable()
export class PasswordService {
  get bcryptSaltRounds(): string | number {
    const securityConfig = this.configService.get<SecurityConfig>('security');
    const saltOrRounds = securityConfig.bcryptSaltOrRound;

    return Number.isInteger(Number(saltOrRounds))
      ? Number(saltOrRounds)
      : saltOrRounds;
  }

  constructor(
    private configService: ConfigService,
    private readonly messages: Messages,
  ) {}

  validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return compare(password, hashedPassword);
  }

  hashPassword(password: string): Promise<string> {
    return hash(password, this.bcryptSaltRounds);
  }
  async passwordValidation(password: string) {
    const exception = {
      status: HttpStatus.BAD_REQUEST,
      message: '',
    };
    if (password.search(/[a-z]/) < 0) {
      exception.message = this.messages.passwordLowercaseException;
    }
    if (password.search(/[A-Z]/) < 0) {
      exception.message = this.messages.passwordUppercaseException;
    }
    if (password.search(/[0-9]/) < 0) {
      exception.message = this.messages.passwordOneDigitException;
    }
    if (password.search(/[\!\@\#\$\%\^\&\*\(\)\_\+\.\,\;\:\-]/) < 0) {
      exception.message = this.messages.passwordSpecialCharacterException;
    }
    if (password.length < 8) {
      exception.message = this.messages.passwordShouldBeMinimumEightCharacters;
    }
    if (exception?.message.trim().length > 0) {
      return exception;
    }
    return undefined;
  }
}
