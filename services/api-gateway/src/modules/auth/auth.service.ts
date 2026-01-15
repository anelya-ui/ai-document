import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto) {
    // TODO: Интеграция с Active Directory
    // Временная заглушка для демонстрации
    const user = await this.validateUser(loginDto.username, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Неверные учетные данные');
    }

    const payload = {
      username: user.username,
      sub: user.id,
      roles: user.roles
    };

    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        roles: user.roles,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const newPayload = {
        username: payload.username,
        sub: payload.sub,
        roles: payload.roles
      };

      return {
        accessToken: this.jwtService.sign(newPayload),
      };
    } catch (error) {
      throw new UnauthorizedException('Недействительный refresh token');
    }
  }

  private async validateUser(username: string, password: string) {
    // TODO: Реализовать интеграцию с Active Directory
    // Временная заглушка
    if (username === 'admin' && password === 'admin') {
      return {
        id: '1',
        username: 'admin',
        fullName: 'Администратор Системы',
        roles: ['admin', 'user'],
      };
    }
    return null;
  }

  async validateUserById(userId: string) {
    // TODO: Получение пользователя из БД или AD
    return {
      id: userId,
      username: 'admin',
      fullName: 'Администратор Системы',
      roles: ['admin', 'user'],
    };
  }
}
