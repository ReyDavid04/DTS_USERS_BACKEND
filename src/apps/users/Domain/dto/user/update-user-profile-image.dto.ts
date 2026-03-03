import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class UpdateUserProfileImageDto {
  @ApiProperty({
    description: 'Image ID to set as profile image',
    example: '507f191e810c19729de860ea',
  })
  @IsString()
  @IsNotEmpty()
  imageId: string;
}
