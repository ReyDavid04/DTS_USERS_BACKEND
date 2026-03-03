import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { MongooseConfigService } from './config';
import { MongooseSchemas } from './providers';

import * as query from './queries'
import * as token from '../../../../Application/tokens'
import { BcryptModule } from '../../bcrypt';

const sharedProviders = [
    { provide: token.BUSINESS_UNIT_REPO, useClass: query.BusinessUnitQuery },
    { provide: token.USER_REPO, useClass: query.UserQuery },
    { provide: token.USER_SECURITY_REPO, useClass: query.UserSecurityQuery },
    { provide: token.USER_SESSION_REPO, useClass: query.UserSessionQuery },
    { provide: token.DEPARTMENT_REPO, useClass: query.DepartmentQuery },
    { provide: token.ROLES_REPO, useClass: query.RolesQuery },
    { provide: token.SHIFT_REPO, useClass: query.ShiftQuery },
    { provide: token.TOOL_REPO, useClass: query.ToolQuery },
    { provide: token.TOOL_TEMPLATE_REPO, useClass: query.ToolTemplateQuery },
    { provide: token.NOTIFICATION_REPO, useClass: query.NotificationQuery },
    { provide: token.IMAGE_REPO, useClass: query.ImageQuery },
];

@Module({
    imports: [
        ConfigModule,
        BcryptModule,
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            useClass: MongooseConfigService,
        }),
        MongooseModule.forFeature(MongooseSchemas),
    ],
    providers: [...sharedProviders],
    exports: [MongooseModule, ...sharedProviders],
})
export class DatabaseModule { }