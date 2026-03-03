import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'shifts', timestamps: true })
export class Shift extends Document {

    @Prop({ required: true, unique: true })
    shift: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    startTime: string;

    @Prop({ required: true })
    endTime: string;

    @Prop({ default: true })
    active: boolean;
}

export const ShiftSchema = SchemaFactory.createForClass(Shift);