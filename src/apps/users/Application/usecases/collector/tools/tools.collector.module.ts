import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateToolUseCase,
    useCases.GetToolUseCase,
    useCases.GetToolsByBusinessUnitUseCase,
    useCases.GetToolsGroupedByBusinessUnitUseCase,
    useCases.UpdateToolUseCase,
    useCases.DeleteToolUseCase
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class ToolsCollectorModule { }
