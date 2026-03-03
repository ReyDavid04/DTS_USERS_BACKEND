import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class LogoutDto {
  @ApiProperty({ 
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NWE3YjNjOGQzZTRmNTIxYjhkNjcyMzQiLCJjbG9jayI6NjM4ODcsInJvbGVJZHMiOlsiNjVhN2IzYzhkM2U0ZjUyMWI4ZDY3MjM1Il0sImlhdCI6MTcwNTUxMjAwMCwiZXhwIjoxNzA1NTE1NjAwfQ.signature',
    description: 'Token JWT de la sesión actual que se desea cerrar. El token será invalidado y el cliente deberá eliminarlo de su almacenamiento local',
    type: String
  })
  @IsString()
  @IsNotEmpty()
  token: string;
}
