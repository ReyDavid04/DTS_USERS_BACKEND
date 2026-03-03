import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateShiftUseCase,
    useCases.GetShiftUseCase,
    useCases.UpdateShiftUseCase,
    useCases.DeleteShiftUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class ShiftCollectorModule { }
