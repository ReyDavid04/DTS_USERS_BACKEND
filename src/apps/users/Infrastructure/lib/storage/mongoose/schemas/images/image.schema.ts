import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ collection: 'images', timestamps: true })
export class Image extends Document {

    @Prop({ required: true })
    base64Data: string;

    @Prop({ required: true })
    mimeType: string;

    @Prop({ required: true })
    fileName: string;

    @Prop()
    description?: string;

    @Prop({ type: Types.ObjectId, ref: 'User' })
    uploadedBy: Types.ObjectId;

    @Prop({ default: true })
    active: boolean;
}

export const ImageSchema = SchemaFactory.createForClass(Image);
