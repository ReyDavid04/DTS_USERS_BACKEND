import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository, UpdateToolTemplateDto } from 'src/apps/users/Domain';
import { TOOL_TEMPLATE_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class UpdateToolTemplateUseCase {
    constructor(
        @Inject(TOOL_TEMPLATE_REPO) private readonly toolTemplateRepo: IToolRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string, dto: UpdateToolTemplateDto) {
        const template = await this.toolTemplateRepo.update(id, dto);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolTemplateUpdated(id, dto);
        
        return template;
    }
}
