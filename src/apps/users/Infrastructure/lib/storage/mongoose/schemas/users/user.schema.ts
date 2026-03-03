import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { BusinessUnit } from '../bussines-unit/bu.schema';
import { Role } from '../roles/roles.schema';
import { Department } from '../departments/department.schema';
import { Notification } from '../notifications/notification.schema';
import { Tool } from '../tools/tools.schema';
import { Image } from '../images/image.schema';

@Schema({ collection: 'users', timestamps: true })
export class User extends Document {

    @Prop({ required: true, trim: true })
    username: string;

    @Prop({ required: true, trim: true, unique: true, index: true })
    email: string;

    @Prop({ required: true, unique: true, index: true })
    clock: number;

    @Prop({ type: Types.ObjectId, ref: User.name, default: null })
    supervisor: Types.ObjectId | null;

    @Prop({ default: true })
    active: boolean;

    @Prop({ default: false })
    authorized: boolean;

    @Prop({ default: true })
    requiresPasswordChange: boolean;

    @Prop({
        type: Types.ObjectId,
        ref: BusinessUnit.name,
        default: null,
        set: (v: any) => (!v || v === '') ? null : v,
    })
    businessUnitId: Types.ObjectId | null;

    @Prop({ type: [Types.ObjectId], ref: Tool.name, default: [] })
    tools: Types.ObjectId[];

    @Prop({ type: [Types.ObjectId], ref: Role.name, default: [] })
    roleIds: Types.ObjectId[];

    @Prop({
        type: Types.ObjectId,
        ref: Department.name,
        default: null,
        set: (v: any) => (!v || v === '') ? null : v,
    })
    departmentId: Types.ObjectId | null;

    @Prop({ type: [Types.ObjectId], ref: Notification.name, default: [] })
    notifications: Types.ObjectId[];

    @Prop({ type: Types.ObjectId, ref: Image.name, default: null })
    profileImage: Types.ObjectId | null;

}

export const UserSchema = SchemaFactory.createForClass(User);