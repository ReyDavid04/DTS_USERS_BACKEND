import { Inject, Injectable } from '@nestjs/common';
import { IImageRepository } from 'src/apps/users/Domain';
import { IMAGE_REPO } from '../../../tokens';

@Injectable()
export class DeleteImageUseCase {
    constructor(@Inject(IMAGE_REPO) private readonly imageRepo: IImageRepository) { }

    /**
     * Soft delete - disable an image
     * @param id - Image ID
     */
    execute(id: string) {
        return this.imageRepo.disable(id);
    }

    /**
     * Hard delete - permanently delete an image
     * @param id - Image ID
     */
    executeHardDelete(id: string) {
        return this.imageRepo.delete(id);
    }
}
