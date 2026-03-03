import { Inject, Injectable } from '@nestjs/common';
import { IRoleRepository } from 'src/apps/users/Domain';
import { ROLES_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class DeleteRoleUseCase {
    constructor(
        @Inject(ROLES_REPO) private readonly roleRepo: IRoleRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string) {
        const result = await this.roleRepo.disable(id);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyRoleDeleted(id);
        
        return result;
    }
}
