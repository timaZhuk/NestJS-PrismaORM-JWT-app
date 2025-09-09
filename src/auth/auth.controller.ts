import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// --- auth router path "/auth"
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //--SIGN UP user
  @Post('register-new-user')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  //--LOGIN user
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
