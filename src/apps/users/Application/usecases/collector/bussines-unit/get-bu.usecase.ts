import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IBusinessUnitRepository } from 'src/apps/users/Domain';
import { BUSINESS_UNIT_REPO } from '../../../tokens';

@Injectable()
export class GetBuUseCase {
    constructor(
        @Inject(BUSINESS_UNIT_REPO) private readonly businessUnitRepo: IBusinessUnitRepository) { }

    async execute(id: string) {
        const businessUnit = await this.businessUnitRepo.findById(id);

        if (!businessUnit) throw new NotFoundException('Business unit not found');

        return businessUnit;
    }

    async executeGetAll() {
        return await this.businessUnitRepo.findAll();
    }
}