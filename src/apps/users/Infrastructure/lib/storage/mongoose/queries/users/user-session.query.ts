import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UserSession } from '../../schemas';
import { IUserSessionRepository } from 'src/apps/users/Domain/repository/users';

@Injectable()
export class UserSessionQuery implements IUserSessionRepository {
  constructor(
    @InjectModel(UserSession.name)
    private readonly sessionModel: Model<UserSession>
  ) {}

  create(data: {
    userId: Types.ObjectId;
    sessionId: string;
    refreshTokenHash: string;
    ipAddress?: string;
    userAgent?: string;
    expiresAt: Date;
  }) {
    // Populate userId on creation (if needed)
    return this.sessionModel.create(data).then(doc => doc.populate('userId'));
  }

  revoke(sessionId: string) {
    return this.sessionModel.findOneAndUpdate(
      { sessionId },
      { $set: { revokedAt: new Date(), active: false } }
    );
  }

  revokeAll(userId: string) {
    return this.sessionModel.updateMany(
      { userId, active: true },
      { $set: { revokedAt: new Date(), active: false } }
    );
  }
}