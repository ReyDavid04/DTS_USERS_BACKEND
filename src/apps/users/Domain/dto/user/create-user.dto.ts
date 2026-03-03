import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsArray, IsNumber } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'User username',
    example: 'john.doe',
  })
  @IsString()
  username: string;

  @ApiProperty({
    description: 'User email address',
    example: 'john.doe@example.com',
    format: 'email',
  })
  @IsString()
  email: string;

  @ApiProperty({
    description: 'Business Unit ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  businessUnitId?: string;

  @ApiProperty({
    description: 'Department ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  departmentId?: string;

  @ApiProperty({
    description: '#Clock',
    example: 63887,
    required: true,
  })
  @IsNumber()
  clock: number;

  @ApiProperty({
    description: 'Role IDs array - User can have multiple roles',
    example: ['507f191e810c19729de860ea', '507f191e810c19729de860eb'],
    type: [String],
    required: false,
  })
  @IsArray()
  @IsOptional()
  roleIds?: string[];

  @ApiProperty({
    description: 'Supervisor ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  supervisor?: string;

  @ApiProperty({
    description: 'User active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;

  @ApiProperty({
    description: 'User authorized to access frontend',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  authorized?: boolean;
}

export class UpdateUserDto {
  @ApiProperty({
    description: 'User username',
    example: 'john.doe',
    required: false,
  })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiProperty({
    description: 'User email address',
    example: 'john.doe@example.com',
    format: 'email',
    required: false,
  })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiProperty({
    description: '#Clock',
    example: 63887,
    required: true,
  })
  @IsNumber()
  @IsOptional()
  clock?: number;

  @ApiProperty({
    description: 'Business Unit ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  businessUnitId?: string;

  @ApiProperty({
    description: 'Department ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  departmentId?: string;

  @ApiProperty({
    description: 'Role IDs array - User can have multiple roles',
    example: ['507f191e810c19729de860ea', '507f191e810c19729de860eb'],
    type: [String],
    required: false,
  })
  @IsArray()
  @IsOptional()
  roleIds?: string[];

  @ApiProperty({
    description: 'Supervisor ID reference',
    example: '507f191e810c19729de860ea',
    required: false,
  })
  @IsString()
  @IsOptional()
  supervisor?: string;

  @ApiProperty({
    description: 'User active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;

  @ApiProperty({
    description: 'User authorized to access frontend',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  authorized?: boolean;
}

export class ApplyToolTemplateDto {
  @ApiProperty({
    description: 'Tool Template ID to apply to the user',
    example: '507f191e810c19729de860eb',
  })
  toolTemplateId: string;
}
