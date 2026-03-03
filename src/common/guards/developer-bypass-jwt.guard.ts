import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { AppConfigService } from '../config/app-config.service';

@Injectable()
export class DeveloperBypassJwtGuard extends AuthGuard('jwt') {
  constructor(
    private readonly reflector: Reflector,
    private readonly logger: WinstonService,
    private readonly appConfig: AppConfigService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = GqlExecutionContext.create(context);
    const req = ctx.getContext()?.req || context.switchToHttp().getRequest();

    const path: string = req?.path || req?.url || '';

    // Si la autenticación está desactivada globalmente, permitir acceso
    if (!this.appConfig.isAuthEnabled()) {
      this.logger.log(`[Guard] ⚠️  AUTENTICACIÓN DESACTIVADA - Acceso permitido sin JWT: ${path}`);
      return true;
    }

    // Skip auth for login route
    if (path.includes('/v1/auth/login')) {
      this.logger.log(`[Guard] Acceso permitido sin JWT para ruta de login: ${path}`);
      return true;
    }

    // Allow bypass if caller explicitly sets developer role header
    const roleHeader = (req?.headers?.['x-role'] || req?.headers?.['x-user-role']) as string;
    if (roleHeader && roleHeader.toUpperCase() === 'DEVELOPER') {
      this.logger.log(`[Guard] Bypass de JWT para DEVELOPER en ${path}`);
      return true;
    }
    
    // Validate JWT token
    try {
      const result = (await super.canActivate(context)) as boolean;
      if (result) {
        const user = req.user;
        this.logger.log(`[Guard] JWT validado exitosamente para userId: ${user?.sub || 'unknown'} en ${path}`);
      }
      return result;
    } catch (error) {
      this.logger.warn(`[Guard] JWT inválido en ${path}: ${error.message}`);
      throw new UnauthorizedException(`JWT validation failed: ${error.message || 'Invalid token'}`);
    }
  }
}
