import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ 
    example: 63887,
    description: 'Número de reloj del empleado utilizado como identificador único para iniciar sesión',
    type: Number
  })
  @IsNumber()
  clock: number;

  @ApiProperty({ 
    example: 'Foxconn123@',
    description: 'Contraseña del usuario. Debe tener al menos 6 caracteres',
    minLength: 6,
    type: String
  })
  @IsString()
  @MinLength(6)
  password: string;
}
