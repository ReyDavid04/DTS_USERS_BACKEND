import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from '../../Application/Services/auth.service';
import { LoginDto } from '../../Domain/dto/login.dto';
import { RefreshTokenDto } from '../../Domain/dto/refresh-token.dto';
import { ValidateTokenDto } from '../../Domain/dto/validate-token.dto';
import { LogoutDto } from '../../Domain/dto/logout.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@ApiTags('🔐 Autenticación')
@Controller('v1/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly logger: WinstonService,
  ) {}

  @Post('login')
  @ApiOperation({ 
    summary: 'Iniciar sesión en el sistema',
    description: 'Autentica a un usuario mediante su número de reloj (clock) y contraseña. Si las credenciales son válidas y el usuario está autorizado, devuelve un token JWT de acceso junto con la información del usuario.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Autenticación exitosa. Devuelve el token de acceso y la información del usuario.',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NWE3YjNjOGQzZTRmNTIxYjhkNjcyMzQiLCJjbG9jayI6NjM4ODcsInJvbGVJZHMiOlsiNjVhN2IzYzhkM2U0ZjUyMWI4ZDY3MjM1Il0sImlhdCI6MTcwNTUxMjAwMCwiZXhwIjoxNzA1NTE1NjAwfQ.signature',
        user: {
          _id: '65a7b3c8d3e4f521b8d67234',
          clock: 63887,
          email: 'usuario@example.com',
          name: 'Juan Pérez',
          authorized: true,
          roleIds: ['65a7b3c8d3e4f521b8d67235']
        }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Credenciales inválidas, usuario no encontrado o usuario no autorizado para acceder al sistema.'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Datos de entrada inválidos. Verifique que el clock y password sean correctos.'
  })
  async login(@Body() dto: LoginDto) {
    try {
      this.logger.log(`[AuthController] POST /v1/auth/login - Clock: ${dto.clock}`);
      const result = await this.authService.login(dto);
      return result;
    } catch (error) {
      this.logger.error(`[AuthController] Error en login para clock ${dto.clock}: ${error.message}`);
      throw error;
    }
  }

  @Post('refresh')
  @ApiOperation({ 
    summary: 'Renovar token de acceso',
    description: 'Permite renovar un token JWT existente generando uno nuevo con información actualizada del usuario. Útil para mantener la sesión activa sin requerir que el usuario vuelva a iniciar sesión. Verifica que el token sea válido, que el usuario exista y esté autorizado antes de emitir un nuevo token.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Token renovado exitosamente. Devuelve el nuevo token de acceso y la información actualizada del usuario.',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NWE3YjNjOGQzZTRmNTIxYjhkNjcyMzQiLCJjbG9jayI6NjM4ODcsInJvbGVJZHMiOlsiNjVhN2IzYzhkM2U0ZjUyMWI4ZDY3MjM1Il0sImlhdCI6MTcwNTUxNTYwMCwiZXhwIjoxNzA1NTE5MjAwfQ.new_signature',
        user: {
          _id: '65a7b3c8d3e4f521b8d67234',
          clock: 63887,
          email: 'usuario@example.com',
          name: 'Juan Pérez',
          authorized: true,
          roleIds: ['65a7b3c8d3e4f521b8d67235']
        }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Token inválido, expirado, usuario no encontrado o usuario no autorizado.'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Datos de entrada inválidos. Verifique que el accessToken sea correcto.'
  })
  async refreshToken(@Body() dto: RefreshTokenDto) {
    try {
      this.logger.log('[AuthController] POST /v1/auth/refresh');
      const result = await this.authService.refreshToken(dto);
      return result;
    } catch (error) {
      this.logger.error(`[AuthController] Error en refresh token: ${error.message}`);
      throw error;
    }
  }

  @Post('validate-token')
  @ApiOperation({ 
    summary: 'Validar token JWT',
    description: 'Verifica la validez de un token JWT comprobando su firma, fecha de expiración, existencia del usuario y estado de autorización. Este endpoint es útil para validar tokens antes de permitir el acceso a recursos protegidos o para verificar si una sesión sigue siendo válida. Retorna información del usuario si el token es válido o un mensaje de error en caso contrario.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Validación completada. Si el token es válido, devuelve información del usuario. Si es inválido, devuelve valid: false con el motivo.',
    schema: {
      oneOf: [
        {
          type: 'object',
          properties: {
            valid: { type: 'boolean', example: true },
            userId: { type: 'string', example: '65a7b3c8d3e4f521b8d67234' },
            clock: { type: 'number', example: 63887 },
            email: { type: 'string', example: 'usuario@example.com' }
          }
        },
        {
          type: 'object',
          properties: {
            valid: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Invalid or expired token' }
          }
        }
      ]
    }
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Datos de entrada inválidos. Verifique que el token sea proporcionado correctamente.'
  })
  async validateToken(@Body() dto: ValidateTokenDto) {
    try {
      this.logger.log('[AuthController] POST /v1/auth/validate-token');
      const result = await this.authService.validateToken(dto);
      return result;
    } catch (error) {
      this.logger.error(`[AuthController] Error en validate token: ${error.message}`);
      throw error;
    }
  }

  @Post('logout')
  @ApiOperation({ 
    summary: 'Cerrar sesión del usuario',
    description: 'Cierra la sesión activa del usuario invalidando su token JWT actual. El cliente debe eliminar el token de su almacenamiento local después de recibir la confirmación. Este endpoint registra el cierre de sesión con fines de auditoría y seguridad.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Sesión cerrada exitosamente. El token ha sido invalidado y el usuario debe ser redirigido a la página de login.',
    schema: {
      example: {
        message: 'Logout successful',
        success: true
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Token inválido o expirado. La sesión ya no es válida.'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Datos de entrada inválidos. Verifique que el token sea proporcionado correctamente.'
  })
  async logout(@Body() dto: LogoutDto) {
    try {
      this.logger.log('[AuthController] POST /v1/auth/logout');
      const result = await this.authService.logout(dto);
      return result;
    } catch (error) {
      this.logger.error(`[AuthController] Error en logout: ${error.message}`);
      throw error;
    }
  }
}
