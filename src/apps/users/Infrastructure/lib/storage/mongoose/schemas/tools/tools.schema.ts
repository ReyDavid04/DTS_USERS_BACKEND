import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Model } from 'mongoose';
import { BusinessUnit } from '../bussines-unit/bu.schema';

export enum ToolMode {
    DEVELOPMENT = 'development',
    PRODUCTION = 'production'
}

@Schema({ collection: 'tools', timestamps: true })
export class Tool extends Document {

    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ required: true })
    link: string;

    @Prop({
        type: [String],
        enum: ToolMode,
        default: [ToolMode.DEVELOPMENT]
    })
    toolMode: ToolMode[];

    @Prop({ type: Types.ObjectId, ref: BusinessUnit.name, required: true })
    businessUnitId: Types.ObjectId;

    @Prop({ default: true })
    active: boolean;
}

export const ToolSchema = SchemaFactory.createForClass(Tool);

// Middleware para agregar urlBase de la businessUnit al link al crear la Tool
ToolSchema.pre('save', async function (next) {
    if (this.isNew && this.businessUnitId && this.link) {
        // Use this.$model() to access models registered in the same connection
        const BusinessUnitModel: Model<BusinessUnit> = this.$model('BusinessUnit');
        const bu = await BusinessUnitModel.findById(this.businessUnitId);
        if (bu && bu.urlBase) {
            // Normalizar urlBase para que empiece con /
            const normalizedUrlBase = bu.urlBase.startsWith('/') ? bu.urlBase : `/${bu.urlBase}`;
            // Remover / inicial del link si existe
            const normalizedLink = this.link.startsWith('/') ? this.link.substring(1) : this.link;
            // Si el link no contiene ya la urlBase, la anteponemos
            if (!this.link.startsWith(normalizedUrlBase)) {
                this.link = `${normalizedUrlBase}/${normalizedLink}`;
            }
        }
    }
    next();
});