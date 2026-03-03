import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain';

@Injectable()
export class CountUnreadNotificationsUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository,
  ) {}

  async execute(userId: string): Promise<number> {
    return this.notificationRepo.countUnread(userId);
  }
}
