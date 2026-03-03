import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class ApplyToolTemplateUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string, toolTemplateId: string) {
        const result = await this.userRepo.applyToolTemplate(
            userId,
            toolTemplateId
        );
        
        // Enviar notificación por socket al usuario con toda la información
        // Incluye el userId, templateId y el resultado completo (usuario actualizado con las tools)
        await this.socketNotification.notifyToolTemplateApplied(userId, toolTemplateId, result);
        
        return result;
    }
}