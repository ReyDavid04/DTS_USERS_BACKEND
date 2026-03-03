import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository } from 'src/apps/users/Domain';
import { TOOL_TEMPLATE_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class DeleteToolTemplateUseCase {
    constructor(
        @Inject(TOOL_TEMPLATE_REPO) private readonly toolTemplateRepo: IToolRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string) {
        const result = await this.toolTemplateRepo.disable(id);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolTemplateDeleted(id);
        
        return result;
    }
}
