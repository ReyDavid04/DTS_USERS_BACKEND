import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class RemoveToolsFromUserUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string, toolIds: string[]) {
        try {
            this.logger.log(`[RemoveToolsFromUser] Quitando ${toolIds.length} herramientas del usuario: ${userId}`);
            
            // Quitar las herramientas del usuario
            const updatedUser = await this.userRepo.removeToolsFromUser(userId, toolIds);
            
            this.logger.log(`[RemoveToolsFromUser] Se quitaron herramientas del usuario: ${userId}`);
            
            // Enviar notificación por socket al usuario con los IDs de las tools removidas
            await this.socketNotification.notifyToolsRemoved(userId, updatedUser, toolIds);
            
            return updatedUser;
        } catch (error) {
            this.logger.error(`[RemoveToolsFromUser] Error al quitar herramientas del usuario ${userId}: ${error.message}`);
            throw error;
        }
    }
}
