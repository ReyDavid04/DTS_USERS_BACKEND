import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class ValidateTokenDto {
  @ApiProperty({ 
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NWE3YjNjOGQzZTRmNTIxYjhkNjcyMzQiLCJjbG9jayI6NjM4ODcsInJvbGVJZHMiOlsiNjVhN2IzYzhkM2U0ZjUyMWI4ZDY3MjM1Il0sImlhdCI6MTcwNTUxMjAwMCwiZXhwIjoxNzA1NTE1NjAwfQ.signature',
    description: 'Token JWT que se desea validar. Se verificará su firma, fecha de expiración, existencia del usuario asociado y estado de autorización. Útil para confirmar que un token sigue siendo válido antes de permitir acceso a recursos protegidos',
    type: String
  })
  @IsString()
  @IsNotEmpty()
  token: string;
}
