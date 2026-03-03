import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'business_units', timestamps: true })
export class BusinessUnit extends Document {


    @Prop({ required: true, unique: true })
    name: string;

    @Prop({
        required: true,
        unique: true,
        lowercase: true,
        default: function () {
            return this.name?.toLowerCase();
        }
    })
    urlBase: string;

    @Prop({ default: true })
    active: boolean;
}

export const BusinessUnitSchema = SchemaFactory.createForClass(BusinessUnit);

// Middleware para mantener urlBase sincronizado cuando cambie el nombre
BusinessUnitSchema.pre('save', function (next) {
    if (this.isModified('name')) {
        this.urlBase = this.name.toLowerCase();
    }
    next();
});