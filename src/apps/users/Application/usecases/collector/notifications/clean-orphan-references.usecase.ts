import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain';
import { getModelToken } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Injectable()
export class CleanOrphanReferencesUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO) private readonly notificationRepo: INotificationRepository,
    @Inject(getModelToken('User')) private readonly userModel: Model<any>,
  ) {}

  async execute(userId: string): Promise<any> {
    const user = await this.userModel.findById(userId).select('notifications');

    if (!user || !user.notifications || user.notifications.length === 0) {
      return { message: 'User has no notifications' };
    }

    const existingNotifications = await this.notificationRepo.findAll({
      _id: { $in: user.notifications },
    });

    const existingIds = existingNotifications.map(n => n._id);

    return this.userModel.updateOne(
      { _id: new Types.ObjectId(userId) },
      { $set: { notifications: existingIds } },
    );
  }
}
