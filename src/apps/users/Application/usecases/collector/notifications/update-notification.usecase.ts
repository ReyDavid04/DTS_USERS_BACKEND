import { Inject, Injectable } from '@nestjs/common';
import { INotificationRepository, UpdateNotificationDto } from 'src/apps/users/Domain';
import { NOTIFICATION_REPO } from '../../../tokens';

@Injectable()
export class UpdateNotificationUseCase {
    constructor(@Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository) { }

    execute(id: string, dto: UpdateNotificationDto) {
        return this.notificationRepo.update(id, dto);
    }
}
