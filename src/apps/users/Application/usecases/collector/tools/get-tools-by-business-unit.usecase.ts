import { Inject, Injectable } from '@nestjs/common';
import { IToolRepository } from 'src/apps/users/Domain';
import { TOOL_REPO } from '../../../tokens';

@Injectable()
export class GetToolsByBusinessUnitUseCase {
    constructor(@Inject(TOOL_REPO) private readonly toolRepo: IToolRepository) { }

    async execute(businessUnitId: string) {
        return await this.toolRepo.findByBusinessUnitId(businessUnitId);
    }
}
