import { Model, Document } from 'mongoose';
import { ICommonQueryRepo } from 'src/apps/users/Domain';

export class BaseService<T extends Document> implements ICommonQueryRepo {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async findAll(filter: Record<string, any> = { active: true }): Promise<any[]> {
    return this.model.find(filter).lean().exec();
  }

  async findById(id: string): Promise<any | null> {
    return this.model.findById(id).lean().exec();
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true }
    ).exec();
  }

  async disable(id: string): Promise<T | null> {
    return this.model.findByIdAndUpdate(
      id,
      { $set: { active: false } },
      { new: true }
    ).exec();
  }
}