import { Strategy, ExtractJwt } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../../auth/auth.service';
import { JwtDto } from '../../auth/dto/jwt.dto';
import { User } from '../../api/users/models/user.model';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private readonly authService: AuthService,
    readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get('JWT_ACCESS_SECRET'),
    });
  }

  async validate(payload: JwtDto): Promise<User> {
    const user: any = await this.authService.validateUser(payload);
    if (!user) {
      throw new UnauthorizedException();
    }
    (payload['firstName'] = user['firstName']),
      (payload['lastName'] = user['lastName']);
    payload['email'] = user['email'];
    payload['name'] = user['name'];
    payload['is_professional'] = user['is_professional'];
    payload['is_admin'] = user['is_admin'];
    payload['is_owner'] = user['is_owner'];
    payload['id'] = user?.['id'];
    return payload;
  }
}
