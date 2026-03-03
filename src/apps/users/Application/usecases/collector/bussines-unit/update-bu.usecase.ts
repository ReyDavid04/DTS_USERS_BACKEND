import { Inject, Injectable } from '@nestjs/common';
import { IBusinessUnitRepository } from 'src/apps/users/Domain';
import { BUSINESS_UNIT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class UpdateBuUseCase {
    constructor(
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(userId: string, dto: any) {
        const payload = { ...dto };

        // Si cambia el nombre, sincronizamos urlBase en minúsculas
        if (dto?.name) {
            payload.urlBase = dto.name.toLowerCase();
        }

        const bu = await this.businessUnitRepo.update(userId, payload);
        this.socketNotification.notifyBusinessUnitUpdated(userId, bu);
        return bu;
    }
}