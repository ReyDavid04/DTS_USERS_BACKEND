import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class DeleteUserUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string) {
        try {
            this.logger.log(`[DeleteUser] Deshabilitando usuario: ${userId}`);
            const user = await this.userRepo.disable(userId);
            if (!user) {
                this.logger.warn(`[DeleteUser] Usuario no encontrado: ${userId}`);
                throw new NotFoundException('User not found');
            }
            this.logger.log(`[DeleteUser] Usuario deshabilitado exitosamente: ${userId}`);
            
            // Enviar notificación por socket al usuario
            await this.socketNotification.notifyUserDeleted(userId);
            
            return user;
        } catch (error) {
            this.logger.error(`[DeleteUser] Error al deshabilitar usuario ${userId}: ${error.message}`);
            throw error;
        }
    }
}