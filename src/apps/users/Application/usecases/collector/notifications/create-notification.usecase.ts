import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateNotificationDto, INotificationRepository } from 'src/apps/users/Domain';
import { NOTIFICATION_REPO } from '../../../tokens';
import { User } from 'src/apps/users/Infrastructure/lib/storage/mongoose/schemas/users/user.schema';
import { Role } from 'src/apps/users/Infrastructure/lib/storage/mongoose/schemas/roles/roles.schema';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@Injectable()
export class CreateNotificationUseCase {
  constructor(
    @Inject(NOTIFICATION_REPO)
    private readonly notificationRepo: INotificationRepository,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Role.name) private readonly roleModel: Model<Role>,
    private readonly logger: WinstonService,
  ) {}

  async execute(dto: CreateNotificationDto) {
    try {
      this.logger.log(`[CreateNotification] Iniciando creación de notificación: ${dto.title}`);
      let usersInvolved = [...dto.usersInvolved];

      // Si notifyAllDevelopers es true, agregar todos los usuarios con rol DEVELOPER
      if (dto.notifyAllDevelopers) {
        this.logger.log('[CreateNotification] Buscando usuarios con rol DEVELOPER');
        const developerRole = await this.roleModel.findOne({ name: 'DEVELOPER' });
        
        if (developerRole) {
          const developers = await this.userModel
            .find({ roleIds: developerRole._id, active: true })
            .select('_id');
          
          const developerIds = developers.map((dev) => dev._id.toString());
          usersInvolved = [...new Set([...usersInvolved, ...developerIds])];
          this.logger.log(`[CreateNotification] ${developerIds.length} developers agregados`);
        }
      }

      this.logger.log(`[CreateNotification] Creando notificación para ${usersInvolved.length} usuarios`);
      // Crear la notificación con los usuarios actualizados
      const notification = await this.notificationRepo.create({
        ...dto,
        usersInvolved: usersInvolved.map((id) => new Types.ObjectId(id)),
      });

      // Agregar el ID de la notificación al arreglo notifications de cada usuario
      if (notification._id) {
        await this.userModel.updateMany(
          { _id: { $in: usersInvolved.map((id) => new Types.ObjectId(id)) } },
          { $addToSet: { notifications: notification._id } },
        );
        this.logger.log(`[CreateNotification] Notificación ${notification._id} creada exitosamente`);
      }

      return notification;
    } catch (error) {
      this.logger.error(`[CreateNotification] Error al crear notificación: ${error.message}`);
      throw error;
    }
  }
}