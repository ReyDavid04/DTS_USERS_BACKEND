import { Inject, Injectable } from '@nestjs/common';
import { IImageRepository, UpdateImageDto } from 'src/apps/users/Domain';
import { IMAGE_REPO } from '../../../tokens';

@Injectable()
export class UpdateImageUseCase {
    constructor(@Inject(IMAGE_REPO) private readonly imageRepo: IImageRepository) { }

    execute(id: string, dto: UpdateImageDto) {
        return this.imageRepo.update(id, dto);
    }
}
