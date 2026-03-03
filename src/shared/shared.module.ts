import { Module } from '@nestjs/common';
import { WinstonModule } from './Wiston';
import { TCPModule } from './microservices';
import { SocketModule } from './socket.io/socket.module';
import { LockModule } from './lockModule/lockModule.module';
import { GraphqlConfigModule } from './graphql';

@Module({
    imports: [
        TCPModule,
        WinstonModule,
        SocketModule,
        LockModule,
        GraphqlConfigModule,
    ],
    exports: [
        TCPModule,
        WinstonModule,
        SocketModule,
        LockModule,
        GraphqlConfigModule,
    ]
})
export class SharedModule { }