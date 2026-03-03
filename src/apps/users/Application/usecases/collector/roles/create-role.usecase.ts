import { Inject, Injectable } from '@nestjs/common';
import { IRoleRepository, CreateRoleDto } from 'src/apps/users/Domain';
import { ROLES_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class CreateRoleUseCase {
    constructor(
        @Inject(ROLES_REPO) private readonly roleRepo: IRoleRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(dto: CreateRoleDto) {
        const role = await this.roleRepo.create(dto);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyRoleCreated(role);
        
        return role;
    }
}
