import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateDepartmentDto {
  @ApiProperty({
    description: 'Department name',
    example: 'Software Engineering',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Department active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateDepartmentDto {
  @ApiProperty({
    description: 'Department name',
    example: 'Software Engineering',
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    description: 'Department active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
