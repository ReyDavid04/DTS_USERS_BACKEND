import { Inject, Injectable } from '@nestjs/common';
import { IImageRepository, CreateImageDto } from 'src/apps/users/Domain';
import { IMAGE_REPO } from '../../../tokens';

@Injectable()
export class CreateImageUseCase {
    constructor(@Inject(IMAGE_REPO) private readonly imageRepo: IImageRepository) { }

    execute(dto: CreateImageDto) {
        return this.imageRepo.create(dto);
    }
}
