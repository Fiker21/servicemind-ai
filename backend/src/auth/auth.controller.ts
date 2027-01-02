import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Roles } from './decorators/roles';
import { RolesGuard } from './guards/roles.guard';
import { UserRole } from '../users/entities/user.entity';
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
  @Post('login')
async login(@Body() loginDto: LoginDto) {
  return this.authService.login(loginDto);
}
@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(
  @Req()
  request: {
    user: {
      id: string;
      email: string;
      role: string;
      organizationId: string | null;
    };
  },
) {
  return request.user;
}
@Get('admin-test')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
adminTest() {
  return {
    message: 'Welcome, Super Admin!',
  };
}
}