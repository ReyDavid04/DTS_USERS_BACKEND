import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsBoolean, IsOptional, IsEnum, IsMongoId } from 'class-validator';

export enum ToolMode {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production'
}

export class CreateToolDto {
  @ApiProperty({ example: 'Linux Server' })
  @IsString()
  title: string;

  @ApiProperty({ example: '/link-tool', required: false })
  @IsString()
  @IsOptional()
  link?: string;

  @ApiProperty({
    enum: ToolMode,
    isArray: true,
    example: [ToolMode.DEVELOPMENT],
    required: false,
  })
  @IsArray()
  @IsEnum(ToolMode, { each: true })
  @IsOptional()
  toolMode?: ToolMode[];

  @ApiProperty({ example: '507f191e810c19729de860ea', description: 'Business Unit ID' })
  @IsMongoId()
  businessUnitId: string;
}

export class UpdateToolDto {
  @ApiProperty({ example: 'Linux Server' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: '/link-tool', required: false })
  @IsString()
  @IsOptional()
  link?: string;

  @ApiProperty({
    enum: ToolMode,
    isArray: true,
    example: [ToolMode.DEVELOPMENT],
    required: false,
  })
  @IsArray()
  @IsEnum(ToolMode, { each: true })
  @IsOptional()
  toolMode?: ToolMode[];

  @ApiProperty({ example: '507f191e810c19729de860ea', description: 'Business Unit ID', required: false })
  @IsMongoId()
  @IsOptional()
  businessUnitId?: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class CreateToolTemplateDto {
  @ApiProperty({
    description: 'Tool Template name',
    example: 'Linux Setup Template',
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Array of Tool IDs included in this template',
    example: ['507f191e810c19729de860ea', '507f191e810c19729de860eb'],
    type: [String],
  })
  @IsArray()
  tools: string[];
}

export class UpdateToolTemplateDto {
  @ApiProperty({
    description: 'Tool Template name',
    example: 'Linux Setup Template',
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'Array of Tool IDs included in this template',
    example: ['507f191e810c19729de860ea', '507f191e810c19729de860eb'],
    type: [String],
  })
  @IsArray()
  @IsOptional()
  tools?: string[];

  @ApiProperty({
    description: 'Tool Template active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
