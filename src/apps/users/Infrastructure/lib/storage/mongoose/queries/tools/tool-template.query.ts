import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ToolTemplate } from '../../schemas';
import { IToolTemplateRepository } from 'src/apps/users/Domain';

@Injectable()
export class ToolTemplateQuery implements IToolTemplateRepository {
    constructor(@InjectModel(ToolTemplate.name) private readonly templateModel: Model<ToolTemplate>) { }

    create(data: any) {
        return this.templateModel.create(data);
    }

    findAll() {
        return this.templateModel
            .find({ active: true })
            .populate({
                path: 'tools',
                populate: { path: 'businessUnitId' }
            })
            .lean();
    }

    findById(id: string) {
        return this.templateModel
            .findById(id)
            .populate({
                path: 'tools',
                populate: { path: 'businessUnitId' }
            })
            .lean();
    }

    update(id: string, data: any) {
        return this.templateModel.findByIdAndUpdate(
            id,
            { $set: data },
            { new: true }
        );
    }

    disable(id: string) {
        return this.templateModel.findByIdAndUpdate(
            id,
            { $set: { active: false } },
            { new: true }
        );
    }
}