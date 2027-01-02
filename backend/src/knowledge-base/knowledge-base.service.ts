import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { KnowledgeItem } from './entities/knowledge-item.entity';
import { CreateKnowledgeItemDto } from './dto/create-knowledge-item.dto';

@Injectable()
export class KnowledgeBaseService {
  constructor(
    @InjectRepository(KnowledgeItem)
    private readonly knowledgeRepository: Repository<KnowledgeItem>,
  ) {}

  // Add new company information
  async create(
    createKnowledgeItemDto: CreateKnowledgeItemDto,
    organizationId: string,
  ) {
    const knowledgeItem = this.knowledgeRepository.create({
      ...createKnowledgeItemDto,
      organizationId,
    });

    return this.knowledgeRepository.save(knowledgeItem);
  }
}