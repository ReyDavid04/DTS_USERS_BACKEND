import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateShiftDto {
  @ApiProperty({
    description: 'Shift name',
    example: 'Morning Shift',
  })
  @IsString()
  shift: string;

  @ApiProperty({
    description: 'Shift description',
    example: '6:00 AM to 2:00 PM',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Shift start time (HH:mm format)',
    example: '06:00',
  })
  @IsString()
  startTime: string;

  @ApiProperty({
    description: 'Shift end time (HH:mm format)',
    example: '14:00',
  })
  @IsString()
  endTime: string;

  @ApiProperty({
    description: 'Shift active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateShiftDto {
  @ApiProperty({
    description: 'Shift name',
    example: 'Morning Shift',
    required: false,
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    description: 'Shift description',
    example: '6:00 AM to 2:00 PM',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Shift start time (HH:mm format)',
    example: '06:00',
    required: false,
  })
  @IsString()
  @IsOptional()
  startTime?: string;

  @ApiProperty({
    description: 'Shift end time (HH:mm format)',
    example: '14:00',
    required: false,
  })
  @IsString()
  @IsOptional()
  endTime?: string;

  @ApiProperty({
    description: 'Shift active status',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
