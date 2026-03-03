import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Role } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class RolesQuery extends BaseService<Role> {

    constructor(@InjectModel(Role.name) model: Model<Role>) {
        super(model);
    }

}