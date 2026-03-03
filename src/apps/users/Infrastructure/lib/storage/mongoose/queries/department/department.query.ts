import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Department } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class DepartmentQuery extends BaseService<Department> {

    constructor(@InjectModel(Department.name) model: Model<Department>) {
        super(model);
    }

}