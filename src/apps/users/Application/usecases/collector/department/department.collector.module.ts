import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateDepartmentUseCase,
    useCases.GetDepartmentUseCase,
    useCases.UpdateDepartmentUseCase,
    useCases.DeleteDepartmentUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class DepartmentCollectorModule { }
