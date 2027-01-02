import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { Organization } from '../../organizations/entities/organization.entity';

export enum KnowledgeSourceType {
  MANUAL = 'MANUAL',
  DOCUMENT = 'DOCUMENT',
}

@Entity('knowledge_items')
@Index(['organizationId'])
export class KnowledgeItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: KnowledgeSourceType,
    default: KnowledgeSourceType.MANUAL,
  })
  sourceType: KnowledgeSourceType;

 @Column({
  type: 'varchar',
  length: 255,
  nullable: true,
})
sourceFileName: string | null;
  @ManyToOne(() => Organization, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}