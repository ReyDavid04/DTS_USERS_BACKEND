import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateToolTemplateUseCase,
    useCases.DeleteToolTemplateUseCase,
    useCases.GetToolTemplateUseCase,
    useCases.UpdateToolTemplateUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class ToolsTemplateCollectorModule { }
