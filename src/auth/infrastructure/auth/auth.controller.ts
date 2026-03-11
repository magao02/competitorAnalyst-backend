import { Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign')
  @HttpCode(HttpStatus.OK)
  async sign() {
    return this.authService.generateJwt();
  }
}
