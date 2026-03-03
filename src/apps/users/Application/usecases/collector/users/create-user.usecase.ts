import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto, IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { DEFAULT_PASSWORD } from 'src/apps/users/shared/constants';
import { toTitleCase } from 'src/apps/users/shared/utils';
import { WinstonService } from 'src/shared/Wiston/winston.service';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class CreateUserUseCase {

    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        private readonly logger: WinstonService,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(dto: CreateUserDto) {
        try {
            this.logger.log(`[CreateUser] Creando usuario con clock: ${dto.clock}, email: ${dto.email}`);
            const userData = {
                ...dto,
                username: toTitleCase(dto.username),
                password: DEFAULT_PASSWORD,
                requiresPasswordChange: true
            };
            
            const user = await this.userRepo.create(userData);
            this.logger.log(`[CreateUser] Usuario creado exitosamente: ${user._id || user.id}`);
            
            // Enviar notificación por socket
            await this.socketNotification.notifyUserCreated(user);
            
            return user;
        } catch (error) {
            this.logger.error(`[CreateUser] Error al crear usuario con clock ${dto.clock}: ${error.message}`);
            throw error;
        }
    }
}