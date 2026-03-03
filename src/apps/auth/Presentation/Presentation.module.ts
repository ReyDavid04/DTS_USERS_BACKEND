import { Module } from '@nestjs/common';
import { AuthController } from './Controllers/auth.controller';
import { ApplicationModule } from '../Application/Application.module';

@Module({
  imports: [ApplicationModule],
  controllers: [AuthController],
})
export class PresentationModule {}
