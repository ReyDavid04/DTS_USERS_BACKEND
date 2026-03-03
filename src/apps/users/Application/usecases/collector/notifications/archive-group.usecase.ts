import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain';

@Injectable()
export class ArchiveGroupUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository,
  ) {}

  async execute(groupId: string): Promise<any> {
    return this.notificationRepo.markGroupAsArchived(groupId);
  }
}
