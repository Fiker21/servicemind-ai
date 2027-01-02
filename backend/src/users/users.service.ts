import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Find all users
  async findAll(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  // Find a user by ID
  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  // Find a user by email
  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOneBy({ email });
  }
  // Create a new user
async create(data: Partial<User>): Promise<User> {
  const user = this.usersRepository.create(data);

  return await this.usersRepository.save(user);
}
}