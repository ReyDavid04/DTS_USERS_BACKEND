import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateImageUseCase,
    useCases.GetImageUseCase,
    useCases.UpdateImageUseCase,
    useCases.DeleteImageUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class ImagesCollectorModule { }
