import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain/repository';
import { INotification } from 'src/apps/users/Domain/interface';

@Injectable()
export class GetUnreadNotificationsUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository,
  ) {}

  async execute(userId: string): Promise<INotification[]> {
    return this.notificationRepo.findUnreadByUserId(userId);
  }
}
