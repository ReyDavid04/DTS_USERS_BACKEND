import { Inject, Injectable } from '@nestjs/common';
import { IDepartmentRepository } from 'src/apps/users/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class DeleteDepartmentUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository,
        private readonly socketNotification: SocketNotificationService
    ) { }

    async execute(id: string) {
        const department = await this.departmentRepo.disable(id);
        await this.socketNotification.notifyDepartmentDeleted(department);
        return department;
    }
}
