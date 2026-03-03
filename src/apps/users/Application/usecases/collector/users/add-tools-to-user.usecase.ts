import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class AddToolsToUserUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(userId: string, toolIds: string[]) {
        try {
            this.logger.log(`[AddToolsToUser] Agregando ${toolIds.length} herramientas al usuario: ${userId}`);
            
            // Obtener el usuario antes de agregar las tools para saber cuáles ya tiene
            const userBefore = await this.userRepo.findById(userId);
            const existingToolIds = userBefore?.tools?.map((tool: any) => tool._id?.toString() || tool.toString()) || [];
            
            // Agregar las herramientas al usuario
            const updatedUser = await this.userRepo.addToolsToUser(userId, toolIds);
            
            // Determinar qué herramientas fueron realmente agregadas
            const addedTools = updatedUser.tools?.filter((tool: any) => {
                const toolId = tool._id?.toString() || tool.toString();
                return !existingToolIds.includes(toolId);
            }) || [];
            
            this.logger.log(`[AddToolsToUser] Se agregaron ${addedTools.length} herramientas nuevas al usuario: ${userId}`);
            
            // Enviar notificación por socket al usuario con las tools agregadas
            await this.socketNotification.notifyToolsAdded(userId, updatedUser, addedTools);
            
            return updatedUser;
        } catch (error) {
            this.logger.error(`[AddToolsToUser] Error al agregar herramientas al usuario ${userId}: ${error.message}`);
            throw error;
        }
    }
}
