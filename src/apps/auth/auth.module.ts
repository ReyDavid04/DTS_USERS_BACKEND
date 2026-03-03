import { Module } from '@nestjs/common';
import { PresentationModule } from './Presentation/Presentation.module';

@Module({
  imports: [
    PresentationModule
  ]
})
export class AuthModule {}
