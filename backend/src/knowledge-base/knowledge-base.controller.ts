import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';

import { KnowledgeBaseService } from './knowledge-base.service';
import { CreateKnowledgeItemDto } from './dto/create-knowledge-item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles';
import { UserRole } from '../users/entities/user.entity';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';

@Controller('knowledge-base')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ORG_ADMIN)
export class KnowledgeBaseController {
  constructor(
    private readonly knowledgeBaseService: KnowledgeBaseService,
  ) {}

    @Post()
  create(
    @Body() createKnowledgeItemDto: CreateKnowledgeItemDto,
    @Request() req: AuthenticatedRequest,
  ) {
    if (!req.user.organizationId) {
      throw new ForbiddenException(
        'Your account is not associated with an organization.',
      );
    }

    return this.knowledgeBaseService.create(
      createKnowledgeItemDto,
      req.user.organizationId,
    );
  }
}