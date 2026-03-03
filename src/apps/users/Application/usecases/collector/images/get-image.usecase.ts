import { Inject, Injectable } from '@nestjs/common';
import { IImageRepository } from 'src/apps/users/Domain';
import { IMAGE_REPO } from '../../../tokens';

@Injectable()
export class GetImageUseCase {
    constructor(@Inject(IMAGE_REPO) private readonly imageRepo: IImageRepository) { }

    /**
     * Get a specific image by ID
     * @param id - Image ID
     */
    execute(id: string) {
        return this.imageRepo.findById(id);
    }

    /**
     * Get all images
     * @param filter - Optional filter criteria
     */
    executeGetAll(filter?: Record<string, any>) {
        return this.imageRepo.findAll(filter);
    }

    /**
     * Get images by user ID (images uploaded by a specific user)
     * @param userId - User ID
     * @param filter - Optional filter criteria
     */
    executeGetByUserId(userId: string, filter?: Record<string, any>) {
        return this.imageRepo.findByUserId(userId, filter);
    }
}
