import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class GetAllUsersQueryDto {
  @ApiProperty({
    name: 'page',
    type: 'number',
    description: 'Page number (0-indexed)',
    example: 0,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  page?: number = 0;

  @ApiProperty({
    name: 'limit',
    type: 'number',
    description: 'Number of users per page',
    example: 10,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  limit?: number = 10;

  @ApiProperty({
    name: 'username',
    type: 'string',
    description: 'Filter by username (partial match)',
    example: 'john',
    required: false,
  })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiProperty({
    name: 'clock',
    type: 'number',
    description: 'Filter by clock number',
    example: 12345,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  clock?: number;
}
