/* eslint-disable @typescript-eslint/no-unsafe-return */
import { EnvConfigService } from '@/shared/infrastructure/env-config/env-config.service';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

type GenerateJwtProps = {
  accessToken: string;
};

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: EnvConfigService,
  ) {}

  async generateJwt(): Promise<GenerateJwtProps> {
    const accessToken = await this.jwtService.signAsync(
      { id: 1 },
      {
        secret: this.configService.getjwtSecret(),
        expiresIn: this.configService.getjwtExpiresIn(),
      },
    );
    return { accessToken };
  }

  async verifyJwt(token: string) {
    return this.jwtService.verifyAsync(token, {
      secret: this.configService.getjwtSecret(),
    });
  }
}
