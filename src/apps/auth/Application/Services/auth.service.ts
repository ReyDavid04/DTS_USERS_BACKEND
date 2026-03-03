import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '../../Domain/dto/login.dto';
import { RefreshTokenDto } from '../../Domain/dto/refresh-token.dto';
import { ValidateTokenDto } from '../../Domain/dto/validate-token.dto';
import { LogoutDto } from '../../Domain/dto/logout.dto';
import { IUserRepository, IUserSecurityRepository } from 'src/apps/users/Domain';
import { USER_REPO, USER_SECURITY_REPO } from 'src/apps/users/Application/tokens';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_REPO) private readonly userRepo: IUserRepository,
    @Inject(USER_SECURITY_REPO) private readonly userSecurityRepo: IUserSecurityRepository,
    private readonly jwtService: JwtService,
    private readonly logger: WinstonService,
  ) {}

  async validateUser(clock: number, password: string) {
    try {
      this.logger.log(`[Auth] Validando credenciales para clock: ${clock}`);
      const user = await this.userRepo.findByClock(clock);
      if (!user) {
        this.logger.warn(`[Auth] Usuario no encontrado con clock: ${clock}`);
        throw new UnauthorizedException('Invalid credentials');
      }

      if (!user.authorized) {
        this.logger.warn(`[Auth] Usuario no autorizado para acceder: ${clock}`);
        throw new UnauthorizedException('User not authorized to access');
      }

      const isValid = await this.userSecurityRepo.validatePassword(user._id?.toString() || user.id, password);
      if (!isValid) {
        this.logger.warn(`[Auth] Contraseña inválida para clock: ${clock}`);
        throw new UnauthorizedException('Invalid credentials');
      }

      this.logger.log(`[Auth] Usuario validado exitosamente: ${clock}`);
      return user;
    } catch (error) {
      this.logger.error(`[Auth] Error en validateUser para clock ${clock}: ${error.message}`);
      throw error;
    }
  }

  async login(dto: LoginDto) {
    try {
      this.logger.log(`[Auth] Intento de login para clock: ${dto.clock}`);
      const user = await this.validateUser(dto.clock, dto.password);
      const payload = {
        sub: user._id?.toString() || user.id,
        clock: user.clock,
        roleIds: user.roleIds?.map((r: any) => r.toString()) || [],
      };

      const token = this.jwtService.sign(payload);
      this.logger.log(`[Auth] Login exitoso para clock: ${dto.clock}, userId: ${payload.sub}`);
      
      return {
        accessToken: token,
        user: user,
      };
    } catch (error) {
      this.logger.error(`[Auth] Error en login para clock ${dto.clock}: ${error.message}`);
      throw error;
    }
  }

  async refreshToken(dto: RefreshTokenDto) {
    try {
      this.logger.log('[Auth] Intento de refresh token');
      
      // Verificar el token actual
      let decoded: any;
      try {
        decoded = this.jwtService.verify(dto.accessToken);
      } catch (error) {
        this.logger.warn('[Auth] Token inválido o expirado en refresh');
        throw new UnauthorizedException('Invalid or expired token');
      }

      // Verificar que el usuario aún exista y esté autorizado
      const user = await this.userRepo.findById(decoded.sub);
      if (!user) {
        this.logger.warn(`[Auth] Usuario no encontrado en refresh: ${decoded.sub}`);
        throw new UnauthorizedException('User not found');
      }

      if (!user.authorized) {
        this.logger.warn(`[Auth] Usuario no autorizado en refresh: ${decoded.sub}`);
        throw new UnauthorizedException('User not authorized');
      }

      // Generar nuevo token con la información actualizada del usuario
      const payload = {
        sub: user._id?.toString() || user.id,
        clock: user.clock,
        roleIds: user.roleIds?.map((r: any) => r.toString()) || [],
      };

      const newToken = this.jwtService.sign(payload);
      this.logger.log(`[Auth] Token refrescado exitosamente para userId: ${payload.sub}`);

      return {
        accessToken: newToken,
        user: user,
      };
    } catch (error) {
      this.logger.error(`[Auth] Error en refreshToken: ${error.message}`);
      throw error;
    }
  }

  async validateToken(dto: ValidateTokenDto) {
    try {
      this.logger.log('[Auth] Validando token');
      
      // Verificar el token
      let decoded: any;
      try {
        decoded = this.jwtService.verify(dto.token);
      } catch (error) {
        this.logger.warn('[Auth] Token inválido o expirado en validación');
        return { valid: false, message: 'Invalid or expired token' };
      }

      // Verificar que el usuario aún exista y esté autorizado
      const user = await this.userRepo.findById(decoded.sub);
      if (!user) {
        this.logger.warn(`[Auth] Usuario no encontrado en validación: ${decoded.sub}`);
        return { valid: false, message: 'User not found' };
      }

      if (!user.authorized) {
        this.logger.warn(`[Auth] Usuario no autorizado en validación: ${decoded.sub}`);
        return { valid: false, message: 'User not authorized' };
      }

      this.logger.log(`[Auth] Token válido para userId: ${decoded.sub}`);
      return {
        valid: true,
        userId: user._id?.toString() || user.id,
        clock: user.clock,
        email: user.email,
      };
    } catch (error) {
      this.logger.error(`[Auth] Error en validateToken: ${error.message}`);
      return { valid: false, message: 'Validation error' };
    }
  }

  async logout(dto: LogoutDto) {
    try {
      this.logger.log('[Auth] Procesando cierre de sesión');
      
      // Verificar el token
      let decoded: any;
      try {
        decoded = this.jwtService.verify(dto.token);
      } catch (error) {
        this.logger.warn('[Auth] Token inválido en logout');
        throw new UnauthorizedException('Invalid token');
      }

      // Registrar el logout para auditoría
      this.logger.log(`[Auth] Sesión cerrada exitosamente para userId: ${decoded.sub}, clock: ${decoded.clock}`);

      return {
        message: 'Logout successful',
        success: true,
      };
    } catch (error) {
      this.logger.error(`[Auth] Error en logout: ${error.message}`);
      throw error;
    }
  }
}
