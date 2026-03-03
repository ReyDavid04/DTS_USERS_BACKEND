import { Inject, Injectable } from '@nestjs/common';
import { IShiftRepository, UpdateShiftDto } from 'src/apps/users/Domain';
import { SHIFT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared/socket.io/socket-notification.service';

@Injectable()
export class UpdateShiftUseCase {
    constructor
    (@Inject(SHIFT_REPO) private readonly shiftRepo: IShiftRepository,
    private readonly socketNotification: SocketNotificationService
) { }

    async execute(id: string, dto: UpdateShiftDto) {
        const updatedShift = await this.shiftRepo.update(id, dto);
        this.socketNotification.notifyShiftUpdated(id, updatedShift);
        return updatedShift;
    }
}
