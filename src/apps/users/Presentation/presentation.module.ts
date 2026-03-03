import { Module } from '@nestjs/common';
import { ApplicationModule } from '../Application/application.module';
import {
  UsersController,
  BusinessUnitsController,
  DepartmentsController,
  RolesController,
  ShiftsController,
  ToolsController,
  ToolTemplatesController,
  NotificationsController,
  ImagesController,
} from './controllers';
import { UsersResolver } from './resolvers/users';
import { ImagesResolver } from './resolvers/images';
import { MicroservicesModule } from './microservices/microservices.module';

@Module({
  imports: [ApplicationModule, MicroservicesModule],
  controllers: [
    UsersController,
    BusinessUnitsController,
    DepartmentsController,
    RolesController,
    ShiftsController,
    ToolsController,
    ToolTemplatesController,
    NotificationsController,
    ImagesController,
  ],
  providers: [UsersResolver, ImagesResolver],
  exports: [MicroservicesModule],
})
export class PresentationModule {}