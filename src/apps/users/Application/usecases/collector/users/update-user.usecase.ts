import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class UpdateUserUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string, dto: any) {
        try {
            this.logger.log(`[UpdateUser] Actualizando usuario: ${userId}`);
            const user = await this.userRepo.update(userId, dto);
            this.logger.log(`[UpdateUser] Usuario actualizado exitosamente: ${userId}`);
            
            // Enviar notificación por socket con el usuario completo actualizado
            await this.socketNotification.notifyUserUpdated(userId, user);
            
            return user;
        } catch (error) {
            this.logger.error(`[UpdateUser] Error al actualizar usuario ${userId}: ${error.message}`);
            throw error;
        }
    }
}