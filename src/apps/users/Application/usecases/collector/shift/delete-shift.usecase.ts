import { Inject, Injectable } from '@nestjs/common';
import { IShiftRepository } from 'src/apps/users/Domain';
import { SHIFT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class DeleteShiftUseCase {
    constructor(
        @Inject(SHIFT_REPO) private readonly shiftRepo: IShiftRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(id: string) {
        const shift = await this.shiftRepo.disable(id);
        this.socketNotification.notifyShiftDeleted(id);
        return shift;
    }
}
