import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository, CreateToolTemplateDto } from 'src/apps/users/Domain';
import { TOOL_TEMPLATE_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class CreateToolTemplateUseCase {
    constructor(
        @Inject(TOOL_TEMPLATE_REPO) private readonly toolTemplateRepo: IToolRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(dto: CreateToolTemplateDto) {
        const template = await this.toolTemplateRepo.create(dto);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolTemplateCreated(template);
        
        return template;
    }
}
