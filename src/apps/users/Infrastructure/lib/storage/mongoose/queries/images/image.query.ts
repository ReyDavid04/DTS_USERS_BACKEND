import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Image } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class ImageQuery extends BaseService<Image> {

    constructor(@InjectModel(Image.name) model: Model<Image>) {
        super(model);
    }

    async findByUserId(userId: string, filter: Record<string, any> = { active: true }): Promise<any[]> {
        const queryFilter = { ...filter, uploadedBy: userId };
        return this.model.find(queryFilter).lean().exec();
    }

    async hardDelete(id: string): Promise<boolean> {
        const result = await this.model.deleteOne({ _id: id }).exec();
        return result.deletedCount > 0;
    }

}
