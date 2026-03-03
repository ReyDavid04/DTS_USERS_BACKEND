import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class RefreshTokenDto {
  @ApiProperty({ 
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NWE3YjNjOGQzZTRmNTIxYjhkNjcyMzQiLCJjbG9jayI6NjM4ODcsInJvbGVJZHMiOlsiNjVhN2IzYzhkM2U0ZjUyMWI4ZDY3MjM1Il0sImlhdCI6MTcwNTUxMjAwMCwiZXhwIjoxNzA1NTE1NjAwfQ.signature',
    description: 'Token JWT actual que se desea renovar. Este token será validado y se generará uno nuevo con información actualizada del usuario y una nueva fecha de expiración',
    type: String
  })
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}
