import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { DeveloperBypassJwtGuard } from '../../../common/guards/developer-bypass-jwt.guard';
import { JwtStrategy } from './strategy/jwt.strategy';
import { AppConfigService } from '../../../common/config/app-config.service';

@Global()
@Module({
  imports: [
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.JWT_SEED'),
        signOptions: { expiresIn: '4h' },
      }),
    }),
  ],
  providers: [
    JwtStrategy,
    DeveloperBypassJwtGuard,
    AppConfigService, // Agregar el provider aquí también
  ],
  exports: [
    JwtStrategy,
    DeveloperBypassJwtGuard,
    JwtModule,
    PassportModule,
  ]
})
export class InfrastructureModule { }
