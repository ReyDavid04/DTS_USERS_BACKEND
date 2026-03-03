import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Tool } from './tools.schema';

@Schema({ collection: 'tool_templates', timestamps: true })
export class ToolTemplate extends Document {

    @Prop({ required: true, unique: true, trim: true })
    title: string;

    @Prop({
        type: [{ type: Types.ObjectId, ref: Tool.name }],
        required: true
    })
    tools: Types.ObjectId[];

    @Prop({ default: true })
    active: boolean;
}

export const ToolTemplateSchema = SchemaFactory.createForClass(ToolTemplate);