import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsOptional, IsEnum, IsBoolean, MaxLength, IsObject } from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ type: [String], description: 'User IDs to notify' })
  @IsArray()
  usersInvolved: string[];

  @ApiProperty({ example: 'New Task Assigned' })
  @IsString()
  @MaxLength(120)
  title: string;

  @ApiProperty({ example: 'You have been assigned a new task' })
  @IsString()
  @MaxLength(1000)
  message: string;

  @ApiProperty({ enum: ['INFO', 'WARNING', 'SUCCESS', 'ERROR'], default: 'INFO' })
  @IsOptional()
  @IsEnum(['INFO', 'WARNING', 'SUCCESS', 'ERROR'])
  type?: 'INFO' | 'WARNING' | 'SUCCESS' | 'ERROR';

  @ApiProperty({
    enum: ['SYSTEM', 'BILLING', 'SECURITY', 'TASK', 'MESSAGE', 'ALERT', 'OTHER'],
    default: 'OTHER'
  })
  @IsOptional()
  @IsEnum(['SYSTEM', 'BILLING', 'SECURITY', 'TASK', 'MESSAGE', 'ALERT', 'OTHER'])
  category?: 'SYSTEM' | 'BILLING' | 'SECURITY' | 'TASK' | 'MESSAGE' | 'ALERT' | 'OTHER';

  @ApiProperty({ enum: ['LOW', 'NORMAL', 'HIGH', 'CRITICAL'], default: 'NORMAL' })
  @IsOptional()
  @IsEnum(['LOW', 'NORMAL', 'HIGH', 'CRITICAL'])
  priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL';

  @ApiProperty({ required: false, description: 'Navigation link' })
  @IsOptional()
  @IsString()
  link?: string;

  @ApiProperty({ required: false, type: Object, description: 'Additional metadata' })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @ApiProperty({ type: [String], default: ['WEB'] })
  @IsOptional()
  @IsArray()
  channels?: string[];

  @ApiProperty({ default: 'SYSTEM' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiProperty({ required: false, description: 'Group ID for bulk operations' })
  @IsOptional()
  @IsString()
  groupId?: string;

  @ApiProperty({ required: false, description: 'Notify all developers' })
  @IsOptional()
  @IsBoolean()
  notifyAllDevelopers?: boolean;

  @ApiProperty({ required: false, description: 'Filter by role' })
  @IsOptional()
  @IsObject()
  roleFilter?: {
    level?: string;
    department?: string;
  };
}

export class UpdateNotificationDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isRead?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isArchived?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  message?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
