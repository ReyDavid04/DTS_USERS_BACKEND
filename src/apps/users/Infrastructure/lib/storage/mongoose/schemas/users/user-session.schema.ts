import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';

@Schema({ collection: 'user_sessions', timestamps: true })
export class UserSession extends Document {

    @Prop({ type: Types.ObjectId, ref: User.name, required: true })
    userId: Types.ObjectId;

    @Prop({ required: true, unique: true })
    sessionId: string;

    @Prop({ required: true })
    refreshTokenHash: string;

    @Prop()
    ipAddress: string;

    @Prop()
    userAgent: string;

    @Prop()
    lastActivityAt: Date;

    @Prop()
    revokedAt: Date | null;

    @Prop({ required: true })
    expiresAt: Date;

    @Prop({ default: true })
    active: boolean;
}

export const UserSessionSchema = SchemaFactory.createForClass(UserSession);