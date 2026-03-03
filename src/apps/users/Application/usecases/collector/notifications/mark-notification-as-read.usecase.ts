import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain/repository';
import { INotification } from 'src/apps/users/Domain/interface';

@Injectable()
export class MarkNotificationAsReadUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository,
  ) {}

  async execute(notificationId: string): Promise<INotification> {
    const notification = await this.notificationRepo.markAsRead(notificationId);

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    return notification;
  }
}
