import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { INotificationRepository } from 'src/apps/users/Domain';
import { NOTIFICATION_REPO } from '../../../tokens';

@Injectable()
export class GetNotificationUseCase {
    constructor(@Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository) { }

    async execute(id: string) {
        const notification = await this.notificationRepo.findById(id);
        if (!notification) throw new NotFoundException('Notification not found');
        return notification;
    }

    async executeGetAll() {
        return await this.notificationRepo.findAll();
    }
}
