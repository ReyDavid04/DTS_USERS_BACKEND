import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateBusinessUnitDto {
  @ApiProperty({
    description: 'Business Unit name',
    example: 'Engineering',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Lowercase base url derived from name',
    example: 'engineering',
    required: false,
    readOnly: true,
  })
  @IsString()
  @IsOptional()
  urlBase?: string;
}

export class UpdateBusinessUnitDto {
  @ApiProperty({
    description: 'Business Unit name',
    example: 'Engineering',
    required: false,
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    description: 'Lowercase base url derived from name',
    example: 'engineering',
    required: false,
    readOnly: true,
  })
  @IsString()
  @IsOptional()
  urlBase?: string;

  @ApiProperty({
    description: 'Business Unit active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
