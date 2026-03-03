import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IToolRepository } from 'src/apps/users/Domain';
import { TOOL_TEMPLATE_REPO } from '../../../tokens';

@Injectable()
export class GetToolTemplateUseCase {
    constructor(@Inject(TOOL_TEMPLATE_REPO) private readonly toolTemplateRepo: IToolRepository) { }

    async execute(id: string) {
        const tool = await this.toolTemplateRepo.findById(id);

        if (!tool) throw new NotFoundException('Tool not found');

        return tool;
    }

    async executeGetAll() {
        return await this.toolTemplateRepo.findAll();
    }
}
