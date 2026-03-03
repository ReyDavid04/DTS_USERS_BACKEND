import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'departments', timestamps: true })
export class Department extends Document {

    @Prop({ required: true, unique: true })
    name: string;

    @Prop({ default: true })
    active: boolean;
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);