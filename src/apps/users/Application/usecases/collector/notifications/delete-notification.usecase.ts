import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { INotificationRepository } from 'src/apps/users/Domain';
import { NOTIFICATION_REPO } from '../../../tokens';
import { User } from 'src/apps/users/Infrastructure/lib/storage/mongoose/schemas/users/user.schema';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@Injectable()
export class DeleteNotificationUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO)
    private readonly notificationRepo: INotificationRepository,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly logger: WinstonService,
  ) {}

  async execute(notificationId: string, userId: string) {
    try {
      this.logger.log(`[DeleteNotification] Eliminando notificación: ${notificationId}`);
      // Check if notification exists
      const notification = await this.notificationRepo.findById(notificationId);
      if (!notification) {
        this.logger.warn(`[DeleteNotification] Notificación no encontrada: ${notificationId}`);
        throw new NotFoundException('Notification not found');
      }

      // Delete the notification
      await this.notificationRepo.delete(notificationId);

      // Remove the notification reference from ALL users' notifications array
      const result = await this.userModel.updateMany(
        { notifications: notificationId },
        { $pull: { notifications: notificationId } },
      );
      this.logger.log(`[DeleteNotification] Notificación eliminada. Usuarios actualizados: ${result.modifiedCount}`);

      return { message: 'Notification deleted successfully' };
    } catch (error) {
      this.logger.error(`[DeleteNotification] Error al eliminar notificación ${notificationId}: ${error.message}`);
      throw error;
    }
  }
}
