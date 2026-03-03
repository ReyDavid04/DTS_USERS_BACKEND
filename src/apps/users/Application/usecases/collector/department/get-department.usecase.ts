import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IDepartmentRepository } from 'src/apps/users/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';

@Injectable()
export class GetDepartmentUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository
    ) { }

    async execute(id: string) {
        const department = await this.departmentRepo.findById(id);

        if (!department) throw new NotFoundException('Department not found');

        return department;
    }

    async executeGetAll() {
        return await this.departmentRepo.findAll();
    }
}
