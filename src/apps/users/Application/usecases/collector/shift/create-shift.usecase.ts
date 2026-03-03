import { Inject, Injectable } from '@nestjs/common';
import { IShiftRepository, CreateShiftDto } from 'src/apps/users/Domain';
import { SHIFT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class CreateShiftUseCase {
    constructor(@Inject(SHIFT_REPO) private readonly shiftRepo: IShiftRepository,
        private readonly socketNotification: SocketNotificationService) { }

    async execute(dto: CreateShiftDto) {
        const shift = await this.shiftRepo.create(dto);
        this.socketNotification.notifyShiftCreated(shift);
        return shift;
    }
}
