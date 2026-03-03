import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { USER_SECURITY_REPO, USER_REPO } from '../../../tokens';
import { UserSecurityQuery } from 'src/apps/users/Infrastructure/lib/storage/mongoose/queries/users/user-security.query';
import { UserQuery } from 'src/apps/users/Infrastructure/lib/storage/mongoose/queries/users/user.query';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class ChangePasswordUseCase {
    constructor(
        @Inject(USER_SECURITY_REPO) private readonly userSecurityQuery: UserSecurityQuery,
        @Inject(USER_REPO) private readonly userQuery: UserQuery,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string, currentPassword: string, newPassword: string) {
        try {
            this.logger.log(`[ChangePassword] Iniciando cambio de contraseña para userId: ${userId}`);
            // Validate current password
            const isValid = await this.userSecurityQuery.validatePassword(userId, currentPassword);
            if (!isValid) {
                this.logger.warn(`[ChangePassword] Contraseña actual incorrecta para userId: ${userId}`);
                throw new BadRequestException('Current password is incorrect');
            }

            // Hash new password
            const passwordHash = await this.userSecurityQuery.hashPassword(newPassword);

            // Update password
            await this.userSecurityQuery.updatePassword(userId, passwordHash);
            
            // Update requiresPasswordChange to false
            await this.userQuery.update(userId, { requiresPasswordChange: false });
            
            this.logger.log(`[ChangePassword] Contraseña cambiada exitosamente y requiresPasswordChange actualizado a false para userId: ${userId}`);
            
            // Enviar notificación por socket al usuario
            await this.socketNotification.notifyPasswordChanged(userId);
            
            return { success: true, message: 'Password changed successfully' };
        } catch (error) {
            this.logger.error(`[ChangePassword] Error al cambiar contraseña para userId ${userId}: ${error.message}`);
            throw error;
        }
    }
}
