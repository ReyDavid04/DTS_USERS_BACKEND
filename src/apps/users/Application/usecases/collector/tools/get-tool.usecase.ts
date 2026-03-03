import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IToolRepository } from 'src/apps/users/Domain';
import { TOOL_REPO } from '../../../tokens';

@Injectable()
export class GetToolUseCase {
    constructor(@Inject(TOOL_REPO) private readonly toolRepo: IToolRepository) { }

    async execute(id: string) {
        const tool = await this.toolRepo.findById(id);

        if (!tool) throw new NotFoundException('Tool not found');

        return tool;
    }

    async executeGetAll() {
        return await this.toolRepo.findAll();
    }
}
