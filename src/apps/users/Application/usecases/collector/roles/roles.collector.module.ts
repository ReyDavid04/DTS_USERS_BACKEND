import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateRoleUseCase,
    useCases.GetRoleUseCase,
    useCases.UpdateRoleUseCase,
    useCases.DeleteRoleUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class RolesCollectorModule { }
