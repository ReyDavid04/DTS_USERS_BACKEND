import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository, CreateToolDto, IBusinessUnitRepository } from 'src/apps/users/Domain';
import { TOOL_REPO, BUSINESS_UNIT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class CreateToolUseCase {
    constructor(
        @Inject(TOOL_REPO) private readonly toolRepo: IToolRepository,
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(dto: CreateToolDto) {
        const payload = { ...dto };

        // Prefija el link con la urlBase de la BU asociada
        if (dto.businessUnitId && dto.link) {
            const bu = await this.businessUnitRepo.findById(dto.businessUnitId);
            if (bu?.urlBase && !dto.link.startsWith(bu.urlBase)) {
                payload.link = `${bu.urlBase}/${dto.link}`;
            }
        }

        const toolCreated = await this.toolRepo.create(payload);

        // Recuperar la tool populada
        const tool = await this.toolRepo.findById(toolCreated._id);

        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolCreated(tool);

        return tool;
    }
}
