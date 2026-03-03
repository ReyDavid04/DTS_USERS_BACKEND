import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.ApplyToolTemplateUseCase,
    useCases.CreateUserUseCase,
    useCases.GetUserUseCase,
    useCases.UpdateUserUseCase,
    useCases.DeleteUserUseCase,
    useCases.ChangePasswordUseCase,
    useCases.UpdateUserProfileImageUseCase,
    useCases.AddToolsToUserUseCase,
    useCases.RemoveToolsFromUserUseCase,
];

@Module({

    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]

})
export class UsersCollectorModule { }