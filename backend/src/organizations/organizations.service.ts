
import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Organization } from './entities/organization.entity';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  // Create a new organization
 async create(data: Partial<Organization>): Promise<Organization> {
  try {
    const organization = this.organizationsRepository.create(data);

    return await this.organizationsRepository.save(organization);
  } catch (error: unknown) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '23505'
  ) {
    throw new ConflictException(
      'An organization with this email or slug already exists.',
    );
  }

  throw error;
}
}
  // Get all organizations
  async findAll(): Promise<Organization[]> {
    return await this.organizationsRepository.find();
  }

  // Get one organization by ID
  async findOne(id: string): Promise<Organization> {
    const organization = await this.organizationsRepository.findOneBy({ id });

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return organization;
  }

  // Update organization information
  async update(
    id: string,
    data: Partial<Organization>,
  ): Promise<Organization> {
    const organization = await this.findOne(id);

    Object.assign(organization, data);

    return await this.organizationsRepository.save(organization);
  }

  // Deactivate an organization
  async deactivate(id: string): Promise<Organization> {
    const organization = await this.findOne(id);

    organization.isActive = false;

    return await this.organizationsRepository.save(organization);
  }
}
