import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IRoleRepository } from 'src/apps/users/Domain';
import { ROLES_REPO } from '../../../tokens';

@Injectable()
export class GetRoleUseCase {
    constructor(@Inject(ROLES_REPO) private readonly roleRepo: IRoleRepository) { }

    async execute(id: string) {
        const role = await this.roleRepo.findById(id);

        if (!role) throw new NotFoundException('Role not found');

        return role;
    }

    async executeGetAll() {
        return await this.roleRepo.findAll();
    }
}
