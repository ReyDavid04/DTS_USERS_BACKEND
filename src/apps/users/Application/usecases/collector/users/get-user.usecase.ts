import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IUserRepository } from 'src/apps/users/Domain';
import { USER_REPO } from '../../../tokens';

@Injectable()
export class GetUserUseCase {
    constructor(@Inject(USER_REPO) private readonly userRepo: IUserRepository) { }

    async execute(userId: string) {
        const user = await this.userRepo.findByIdWithRelations(userId);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }
    
    async executeGetAll(filters?: { page?: number; limit?: number; username?: string; clock?: number }) {
        return await this.userRepo.findAll(filters);
    }

    async executeGetByIds(ids: string[]) {
        return await this.userRepo.findByIds(ids);
    }

    async executeGetByBusinessUnitId(businessUnitId: string, filter?: Record<string, any>) {
        return await this.userRepo.findByBusinessUnitId(businessUnitId, filter);
    }

    async executeGetByDepartmentId(departmentId: string, filter?: Record<string, any>) {
        return await this.userRepo.findByDepartmentId(departmentId, filter);
    }

    async executeGetByRoleId(roleId: string, filter?: Record<string, any>) {
        return await this.userRepo.findByRoleId(roleId, filter);
    }

    async executeGetUserTools(userId: string) {
        const user = await this.userRepo.findByIdWithRelations(userId);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user.tools || [];
    }

    async executeGetUserRoles(userId: string) {
        const user = await this.userRepo.findByIdWithRelations(userId);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user.roles || [];
    }
}