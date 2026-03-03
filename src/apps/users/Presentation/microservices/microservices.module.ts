import { Module } from '@nestjs/common';
import { ApplicationModule } from '../../Application/application.module';
import { UsersMicroserviceController, ImagesMicroserviceController } from './controllers';

@Module({
  imports: [ApplicationModule],
  controllers: [
    UsersMicroserviceController,
    ImagesMicroserviceController,
  ],
})
export class MicroservicesModule {}
