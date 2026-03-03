import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'roles', timestamps: true })
export class Role extends Document {

    @Prop({ required: true, unique: true })
    name: string;

    @Prop({ default: true })
    active: boolean;
}

export const RoleSchema = SchemaFactory.createForClass(Role);