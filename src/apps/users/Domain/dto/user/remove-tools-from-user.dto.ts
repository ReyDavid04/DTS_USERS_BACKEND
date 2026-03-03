import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsString, ArrayMinSize } from 'class-validator';

/**
 * DTO para quitar herramientas de un usuario
 */
export class RemoveToolsFromUserDto {
  @ApiProperty({
    description: 'Array de IDs de herramientas a quitar del usuario',
    example: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    type: [String],
    minItems: 1,
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'Debe proporcionar al menos un ID de herramienta' })
  @IsString({ each: true, message: 'Cada ID debe ser una cadena válida' })
  @IsNotEmpty({ each: true, message: 'Los IDs no pueden estar vacíos' })
  toolIds: string[];
}
