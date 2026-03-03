import { Inject, Injectable } from '@nestjs/common';
import { IDepartmentRepository, CreateDepartmentDto } from 'src/apps/users/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';
import { SocketNotificationService } from 'src/shared';

@Injectable()
export class CreateDepartmentUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository,
        private readonly socketNotification: SocketNotificationService,
    ) { }

    async execute(dto: CreateDepartmentDto) {
        const department = await this.departmentRepo.create(dto);

        await this.socketNotification.notifyDepartmentCreated(department);

        return department;
    }
}
