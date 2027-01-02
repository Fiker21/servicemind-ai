
import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';

@Controller('organizations')
export class OrganizationsController {
  constructor(
    private readonly organizationsService: OrganizationsService,
  ) {}

  // Register a new organization
  @Post()
  create(@Body() createOrganizationDto: CreateOrganizationDto) {
    return this.organizationsService.create(createOrganizationDto);
  }

  // Retrieve all organizations
  @Get()
  findAll() {
    return this.organizationsService.findAll();
  }

  // Retrieve one organization by ID
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.organizationsService.findOne(id);
  }
  // Update organization information
@Patch(':id')
update(
  @Param('id', ParseUUIDPipe) id: string,
  @Body() updateOrganizationDto: UpdateOrganizationDto,
) {
  return this.organizationsService.update(
    id,
    updateOrganizationDto,
  );
}
// Deactivate an organization
@Patch(':id/deactivate')
deactivate(@Param('id', ParseUUIDPipe) id: string) {
  return this.organizationsService.deactivate(id);
}
}
