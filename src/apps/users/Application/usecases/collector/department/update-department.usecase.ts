import { Inject, Injectable } from '@nestjs/common';
import { IDepartmentRepository, UpdateDepartmentDto } from 'src/apps/users/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class UpdateDepartmentUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(id: string, dto: UpdateDepartmentDto) {
        const department = await this.departmentRepo.update(id, dto);
        await this.socketNotification.notifyDepartmentUpdated(id, department);
        return department;      
    }
}
