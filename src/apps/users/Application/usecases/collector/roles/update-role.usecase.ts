import { Inject, Injectable } from '@nestjs/common';
import { IRoleRepository, UpdateRoleDto } from 'src/apps/users/Domain';
import { ROLES_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class UpdateRoleUseCase {
    constructor(
        @Inject(ROLES_REPO) private readonly roleRepo: IRoleRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string, dto: UpdateRoleDto) {
        const role = await this.roleRepo.update(id, dto);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyRoleUpdated(id, dto);
        
        return role;
    }
}
