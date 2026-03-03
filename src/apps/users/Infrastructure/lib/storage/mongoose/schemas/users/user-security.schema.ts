import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';

@Schema({ collection: 'users_security', timestamps: true })
export class UserSecurity extends Document {

    @Prop({ type: Types.ObjectId, ref: User.name, required: true, unique: true })
    userId: Types.ObjectId;

    @Prop({ required: true })
    passwordHash: string;

    @Prop([
        {
            hash: { type: String },
            changedAt: { type: Date }
        }
    ])
    passwordHistory: { hash: string; changedAt: Date }[];

    @Prop()
    passwordChangedAt: Date;

    @Prop()
    passwordExpiredAt: Date;

    @Prop({ default: 0 })
    failedLoginAttempts: number;

    @Prop({ default: null })
    lockedUntil: Date | null;
}

export const UserSecuritySchema = SchemaFactory.createForClass(UserSecurity);