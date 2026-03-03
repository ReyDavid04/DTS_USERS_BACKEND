import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository, UpdateToolDto, IBusinessUnitRepository } from 'src/apps/users/Domain';
import { TOOL_REPO, BUSINESS_UNIT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class UpdateToolUseCase {
    constructor(
        @Inject(TOOL_REPO) private readonly toolRepo: IToolRepository,
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(id: string, dto: UpdateToolDto) {
        const payload: any = { ...dto };

        // Recompone el link con la urlBase de la BU cuando cambie el BU o el link
        if (dto.businessUnitId || dto.link) {
            const current = await this.toolRepo.findById(id);
            const targetBuId = dto.businessUnitId ?? current?.businessUnitId?.toString();
            const baseLink = dto.link ?? current?.link;

            if (targetBuId && baseLink) {
                const bu = await this.businessUnitRepo.findById(targetBuId);
                if (bu?.urlBase && !baseLink.startsWith(bu.urlBase)) {
                    payload.link = `${bu.urlBase}/${baseLink}`;
                } else {
                    payload.link = baseLink;
                }
            }
        }

        const tool = await this.toolRepo.update(id, payload);
        
        // Enviar notificación por socket a todos los usuarios
        await this.socketNotification.notifyToolUpdated(id, payload);
        
        return tool;
    }
}
