import { Inject, Injectable } from '@nestjs/common';
import { IBusinessUnitRepository } from 'src/apps/users/Domain';
import { BUSINESS_UNIT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io/socket-notification.service';

@Injectable()
export class DeleteBuUseCase {
    constructor(
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(userId: string) {
        const bu = await this.businessUnitRepo.disable(userId);
        this.socketNotification.notifyBusinessUnitDeleted(bu);
        return bu;
    }
}