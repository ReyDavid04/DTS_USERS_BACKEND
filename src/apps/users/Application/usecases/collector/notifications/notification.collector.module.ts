import { Module } from '@nestjs/common';

import * as useCases from '.';
import { InfrastructureModule } from 'src/apps/users/Infrastructure/Infrastructure.module';

const sharedProviders = [
    useCases.CreateNotificationUseCase,
    useCases.GetNotificationUseCase,
    useCases.GetUserNotificationsUseCase,
    useCases.GetUnreadNotificationsUseCase,
    useCases.CountUnreadNotificationsUseCase,
    useCases.MarkNotificationAsReadUseCase,
    useCases.MarkGroupAsReadUseCase,
    useCases.ArchiveNotificationUseCase,
    useCases.ArchiveGroupUseCase,
    useCases.UpdateNotificationUseCase,
    useCases.DeleteNotificationUseCase,
    useCases.DeleteNotificationGroupUseCase,
    useCases.CleanOrphanReferencesUseCase,
];

@Module({
    imports: [InfrastructureModule],
    providers: [...sharedProviders],
    exports: [...sharedProviders]
})
export class NotificationCollectorModule { }
