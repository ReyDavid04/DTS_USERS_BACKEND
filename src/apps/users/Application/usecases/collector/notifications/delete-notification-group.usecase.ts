import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { NOTIFICATION_REPO } from '../../../tokens';
import { INotificationRepository } from 'src/apps/users/Domain';
import { Model, Types } from 'mongoose';
import { User } from 'src/apps/users/Infrastructure/lib/storage/mongoose/schemas/users/user.schema';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@Injectable()
export class DeleteNotificationGroupUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO)
    private readonly notificationRepo: INotificationRepository,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly logger: WinstonService,
  ) {}

  async execute(groupId: string, userId: string) {
    try {
      this.logger.log(`[DeleteNotificationGroup] Eliminando grupo de notificaciones: ${groupId}`);
      // Obtener todas las notificaciones del grupo
      const notifications = await this.notificationRepo.findByGroupId(groupId);
      const notificationIds = notifications.map((n) => n._id);

      if (notificationIds.length === 0) {
        this.logger.warn(`[DeleteNotificationGroup] No se encontraron notificaciones para el grupo: ${groupId}`);
        return { message: 'No notifications found for this group' };
      }

      this.logger.log(`[DeleteNotificationGroup] Eliminando ${notificationIds.length} notificaciones del grupo`);
      // Eliminar las referencias de TODOS los usuarios
      const userUpdate = await this.userModel.updateMany(
        { notifications: { $in: notificationIds } },
        { $pull: { notifications: { $in: notificationIds } } },
      );

      // Eliminar todas las notificaciones del grupo
      await this.notificationRepo.deleteByGroupId(groupId);
      this.logger.log(`[DeleteNotificationGroup] Grupo eliminado. Usuarios actualizados: ${userUpdate.modifiedCount}`);

      return { message: 'Notification group deleted successfully' };
    } catch (error) {
      this.logger.error(`[DeleteNotificationGroup] Error al eliminar grupo ${groupId}: ${error.message}`);
      throw error;
    }
  }
}
