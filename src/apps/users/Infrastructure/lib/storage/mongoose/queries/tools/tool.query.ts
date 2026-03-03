import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Tool } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class ToolQuery extends BaseService<Tool> {

    constructor(@InjectModel(Tool.name) model: Model<Tool>) {
        super(model);
    }

    async findAll(filter: Record<string, any> = { active: true }): Promise<any[]> {
        return this.model.find(filter).populate('businessUnitId').lean().exec();
    }

    async findById(id: string): Promise<any | null> {
        return this.model.findById(id).populate('businessUnitId').lean().exec();
    }

    async findByBusinessUnitId(businessUnitId: string, filter: Record<string, any> = { active: true }): Promise<any[]> {
        const queryFilter = { ...filter, businessUnitId };
        return this.model.find(queryFilter).populate('businessUnitId').lean().exec();
    }

    async findAllGroupedByBusinessUnit(filter: Record<string, any> = {}): Promise<any[]> {
        return this.model.aggregate([
            { $match: filter },
            {
                $addFields: {
                    businessUnitObjectId: {
                        $cond: {
                            if: { $eq: [{ $type: "$businessUnitId" }, "string"] },
                            then: { $toObjectId: "$businessUnitId" },
                            else: "$businessUnitId"
                        }
                    }
                }
            },
            {
                $lookup: {
                    from: 'business_units',
                    localField: 'businessUnitObjectId',
                    foreignField: '_id',
                    as: 'businessUnit'
                }
            },
            { $unwind: '$businessUnit' },
            {
                $group: {
                    _id: '$businessUnit._id',
                    bu: { $first: '$businessUnit.name' },
                    tools: {
                        $push: {
                            _id: '$_id',
                            title: '$title',
                            link: '$link',
                            toolMode: '$toolMode',
                            businessUnitId: '$businessUnit',
                            active: '$active',
                            createdAt: '$createdAt',
                            updatedAt: '$updatedAt'
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    bu: 1,
                    tools: 1
                }
            },
            { $sort: { bu: 1 } }
        ]).exec();
    }

}