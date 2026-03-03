import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ collection: 'notifications', timestamps: true })
export class Notification extends Document {
    
    @Prop({  type: [Types.ObjectId], required: true, index: true, ref: 'User' })
    usersInvolved: Types.ObjectId[];

    @Prop({ required: true, maxlength: 120 }) 
    title: string;

    @Prop({ required: true, maxlength: 1000 })
    message: string;

    @Prop({ enum: ['INFO', 'WARNING', 'SUCCESS', 'ERROR'], default: 'INFO', index: true })
    type: string;

    @Prop({
        enum: [
            'SYSTEM',
            'BILLING',
            'SECURITY',
            'TASK',
            'MESSAGE',
            'ALERT',
            'OTHER',
        ],
        default: 'OTHER',
    })
    category: string;

    @Prop({ enum: ['LOW', 'NORMAL', 'HIGH', 'CRITICAL'], default: 'NORMAL', index: true })
    priority: string;

    @Prop({ default: false, index: true })
    isRead: boolean;

    @Prop({ default: false, index: true })
    isArchived: boolean;

    @Prop()
    link?: string;

    @Prop({ type: Object, default: {} })
    metadata?: Record<string, any>;

    @Prop({ type: [String], default: ['WEB'] })
    channels: string[];

    @Prop({ default: 'SYSTEM' })
    source: string;

    @Prop({ index: true })
    groupId?: string;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);

// TTL index: elimina notificaciones después de 7 días
NotificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 604800 });