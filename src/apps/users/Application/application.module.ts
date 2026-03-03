import { Module } from '@nestjs/common';
import * as useCasemodule from './usecases';


const sharedModules = [
    useCasemodule.UsersCollectorModule,
    useCasemodule.BuCollectorModule,
    useCasemodule.RolesCollectorModule,
    useCasemodule.ShiftCollectorModule,
    useCasemodule.ToolsCollectorModule,
    useCasemodule.DepartmentCollectorModule,
    useCasemodule.ToolsTemplateCollectorModule,
    useCasemodule.NotificationCollectorModule,
    useCasemodule.ImagesCollectorModule,
]

@Module({
    imports: [
        ...sharedModules
    ],
    exports: [
        ...sharedModules
    ]
})
export class ApplicationModule { }