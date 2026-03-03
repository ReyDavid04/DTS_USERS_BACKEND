import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository } from 'src/apps/users/Domain';
import { TOOL_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class DeleteToolUseCase {
    constructor(
        @Inject(TOOL_REPO) private readonly toolRepo: IToolRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string) {
        const result = await this.toolRepo.disable(id);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolDeleted(id);
        
        return result;
    }
}
