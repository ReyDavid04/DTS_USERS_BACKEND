import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateBuUseCase,
    useCases.GetBuUseCase,
    useCases.UpdateBuUseCase,
    useCases.DeleteBuUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class BuCollectorModule { }