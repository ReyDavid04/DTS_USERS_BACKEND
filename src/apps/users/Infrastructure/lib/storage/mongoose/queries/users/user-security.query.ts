import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UserSecurity } from '../../schemas';
import { BcryptService, BCRYPT_SERVICE } from '../../../../bcrypt';
import { IUserSecurityRepository } from 'src/apps/users/Domain/repository/users';

@Injectable()
export class UserSecurityQuery implements IUserSecurityRepository {
    constructor(
        @InjectModel(UserSecurity.name) private readonly securityModel: Model<UserSecurity>,
        @Inject(BCRYPT_SERVICE) private readonly bcryptService: BcryptService
    ) { }

    create(userId: Types.ObjectId, passwordHash: string) {
        return this.securityModel.create({
            userId,
            passwordHash,
            passwordHistory: [],
            passwordChangedAt: new Date()
        });
    }

    updatePassword(userId: string, newHash: string) {
        const userObjectId = new Types.ObjectId(userId);
        return this.securityModel.findOneAndUpdate(
            { userId: userObjectId },
            {
                $push: {
                    passwordHistory: {
                        hash: newHash,
                        changedAt: new Date()
                    }
                },
                $set: {
                    passwordHash: newHash,
                    passwordChangedAt: new Date()
                }
            },
            { new: true }
        );
    }

    async validatePassword(userId: string, plainPassword: string): Promise<boolean> {
        const userObjectId = new Types.ObjectId(userId);
        const security = await this.securityModel.findOne({ userId: userObjectId });
        if (!security) return false;
        return this.bcryptService.compare(plainPassword, security.passwordHash);
    }

    getByUserId(userId: string) {
        const userObjectId = new Types.ObjectId(userId);
        return this.securityModel.findOne({ userId: userObjectId });
    }

    async hashPassword(plainPassword: string): Promise<string> {
        return this.bcryptService.hash(plainPassword, 10);
    }
}