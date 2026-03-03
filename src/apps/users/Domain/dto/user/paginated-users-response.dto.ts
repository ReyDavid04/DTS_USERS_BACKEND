import { ApiProperty } from '@nestjs/swagger';

export class PaginatedUsersResponseDto {
  @ApiProperty({
    description: 'Total number of users matching the filter',
    example: 42,
  })
  total: number;

  @ApiProperty({
    description: 'Current page (0-indexed)',
    example: 0,
  })
  page: number;

  @ApiProperty({
    description: 'Number of users per page',
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'Total number of pages',
    example: 5,
  })
  totalPages: number;

  @ApiProperty({
    description: 'Array of users for the current page',
    example: [],
  })
  users: any[];
}
