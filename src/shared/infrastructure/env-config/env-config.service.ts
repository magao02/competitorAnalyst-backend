import { Injectable } from '@nestjs/common';
import { EnvConfig } from './env-config.interface';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EnvConfigService implements EnvConfig {
  constructor(private readonly configService: ConfigService) {}

  getAppPort(): number {
    return Number(this.configService.get<number>('APP_PORT', 3000));
  }

  getEnv(): string {
    return this.configService.get<string>('NODE_ENV', 'development');
  }

  getjwtSecret(): string {
    return this.configService.get<string>('JWT_SECRET', 'jwt_secret_key');
  }
  getjwtExpiresIn(): number {
    return this.configService.get<number>('JWT_EXPIRES_IN', 86400);
  }
}
