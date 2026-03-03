import { Module } from '@nestjs/common';
import { AuthService } from './Services/auth.service';
import { InfrastructureModule } from '../Infrastructure/Infrastructure.module';
import { DatabaseModule } from 'src/apps/users/Infrastructure';

@Module({
  imports: [
    DatabaseModule,
    InfrastructureModule,
  ],
  providers: [
    AuthService
  ],
  exports: [
    AuthService
  ]
})
export class ApplicationModule { }
