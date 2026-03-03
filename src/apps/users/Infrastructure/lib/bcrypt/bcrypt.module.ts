import { Module } from '@nestjs/common';
import { BcryptService } from './bcrypt.service';
import * as tokens from './bcrypt.tokens';

@Module({
    providers: [
        {
            provide: tokens.BCRYPT_SERVICE,
            useClass: BcryptService
        },
        BcryptService
    ],
    exports: [tokens.BCRYPT_SERVICE, BcryptService]
})
export class BcryptModule { }
