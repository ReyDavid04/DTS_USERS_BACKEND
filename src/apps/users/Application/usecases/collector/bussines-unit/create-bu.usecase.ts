import { Inject, Injectable } from '@nestjs/common';
import { IBusinessUnitRepository } from 'src/apps/users/Domain';
import { BUSINESS_UNIT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class CreateBuUseCase {
    constructor(
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(dto: any) {
        const payload = { ...dto };

        // Genera urlBase en minúsculas a partir del nombre
        if (dto?.name) {
            payload.urlBase = dto.name.toLowerCase();
        }

        const bu = await this.businessUnitRepo.create(payload);
        this.socketNotification.notifyBusinessUnitCreated(bu);
        return bu;
    }
}