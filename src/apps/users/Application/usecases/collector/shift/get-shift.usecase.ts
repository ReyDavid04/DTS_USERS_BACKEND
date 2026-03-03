import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IShiftRepository } from 'src/apps/users/Domain';
import { SHIFT_REPO } from '../../../tokens';

@Injectable()
export class GetShiftUseCase {
    constructor(@Inject(SHIFT_REPO) private readonly shiftRepo: IShiftRepository) { }

    async execute(id: string) {
        const shift = await this.shiftRepo.findById(id);

        if (!shift) throw new NotFoundException('Shift not found');

        return shift;
    }

    async executeGetAll() {
        return await this.shiftRepo.findAll();
    }
}
