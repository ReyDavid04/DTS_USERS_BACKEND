import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BusinessUnit } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class BusinessUnitQuery extends BaseService<BusinessUnit> {

    constructor(@InjectModel(BusinessUnit.name) model: Model<BusinessUnit>) {
        super(model);
    }

}