import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Shift } from '../../schemas';
import { BaseService } from '../common/base.query';

@Injectable()
export class ShiftQuery extends BaseService<Shift> {

    constructor(@InjectModel(Shift.name) model: Model<Shift>) {
        super(model);
    }

}