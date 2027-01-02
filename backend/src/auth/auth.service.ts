
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { UsersService } from '../users/users.service';
import { OrganizationsService } from '../organizations/organizations.service';
import { RegisterDto } from './dto/register.dto';
import { User, UserRole } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private organizationsService: OrganizationsService,
    private jwtService: JwtService,
  ) {}

  // Register a new user
  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(
      registerDto.email,
    );

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    let organization = null;

    if (registerDto.organizationId) {
      organization = await this.organizationsService.findOne(
        registerDto.organizationId,
      );

      if (!organization.isActive) {
        throw new NotFoundException('Organization is inactive');
      }
    }

    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      10,
    );

    const savedUser = await this.usersService.create({
  fullName: registerDto.fullName,
  email: registerDto.email,
  password: hashedPassword,
  role: UserRole.CUSTOMER,
  organizationId: organization?.id ?? null,
});
    const { password, ...result } = savedUser;

    return result;
  }
  // Login an existing user
async login(loginDto: LoginDto) {
  const user = await this.usersService.findByEmail(loginDto.email);

  if (!user) {
    throw new NotFoundException('Invalid email or password');
  }

  if (!user.isActive) {
    throw new NotFoundException('Your account is inactive');
  }

  const isPasswordValid = await bcrypt.compare(
    loginDto.password,
    user.password,
  );

  if (!isPasswordValid) {
    throw new NotFoundException('Invalid email or password');
  }

  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    organizationId: user.organizationId,
  };

  const accessToken = await this.jwtService.signAsync(payload);

  const { password, ...result } = user;

  return {
    message: 'Login successful',
    accessToken,
    user: result,
  };
}
}