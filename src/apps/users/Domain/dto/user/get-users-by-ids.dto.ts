import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class GetUsersByIdsDto {
  @ApiProperty({
    description: 'Array of user IDs to retrieve',
    example: ['507f191e810c19729de860ea', '507f191e810c19729de860eb'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @Type(() => String)
  ids: string[];
}
