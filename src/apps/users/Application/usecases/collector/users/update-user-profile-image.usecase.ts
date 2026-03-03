import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IUserRepository, IImageRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';
import { IMAGE_REPO } from '../../../tokens/image';
import { SocketNotificationService } from 'src/shared/socket.io';

@Injectable()
export class UpdateUserProfileImageUseCase {
    constructor(
        @Inject(USER_REPO) private readonly userRepo: IUserRepository,
        @Inject(IMAGE_REPO) private readonly imageRepo: IImageRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    /**
     * Update user's profile image
     * @param userId - User ID
     * @param imageId - Image ID to set as profile image
     */
    async execute(userId: string, imageId: string) {
        // Verify image exists
        const image = await this.imageRepo.findById(imageId);
        if (!image) {
            throw new NotFoundException(`Image with ID ${imageId} not found`);
        }

        // Update user's profile image
        const user = await this.userRepo.update(userId, { profileImage: imageId });
        
        // Enviar notificación por socket al usuario
        await this.socketNotification.notifyProfileImageUpdated(userId, image.url || imageId);
        
        return user;
    }

    /**
     * Remove user's profile image
     * @param userId - User ID
     */
    async executeRemoveProfileImage(userId: string) {
        const user = await this.userRepo.update(userId, { profileImage: null });
        
        // Enviar notificación por socket al usuario
        await this.socketNotification.notifyProfileImageUpdated(userId, null);
        
        return user;
    }
}
