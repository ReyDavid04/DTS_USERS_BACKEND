import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { DatabaseModule } from './lib/storage/mongoose/database.module';
import { BcryptModule } from './lib/bcrypt';
import { WinstonModule, SocketModule, LockModule, GraphqlConfigModule } from 'src/shared';

@Module({
    imports: [
        DatabaseModule,
        GraphqlConfigModule,
        BcryptModule,
        CacheModule.register({ ttl: 30, max: 1000 }),
        WinstonModule,
        SocketModule,
        LockModule
    ],
    exports: [DatabaseModule, BcryptModule],
})
export class InfrastructureModule { }