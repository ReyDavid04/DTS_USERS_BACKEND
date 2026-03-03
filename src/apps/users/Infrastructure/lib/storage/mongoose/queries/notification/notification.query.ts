import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { INotification, INotificationRepository } from 'src/apps/users/Domain';
import { Notification } from '../../schemas';

@Injectable()
export class NotificationQuery implements INotificationRepository {
  constructor(@InjectModel(Notification.name) private readonly model: Model<Notification>) {}

  async create(data: Partial<INotification>): Promise<INotification> {
    const notification = await this.model.create(data);
    return notification.toObject() as INotification;
  }

  async findById(id: string | Types.ObjectId): Promise<INotification | null> {
    const notification = await this.model.findById(id).populate('usersInvolved');
    return notification ? (notification.toObject() as INotification) : null;
  }

  async findAll(filter?: Record<string, any>): Promise<INotification[]> {
    const notifications = await this.model.find(filter || {}).populate('usersInvolved').sort({ createdAt: -1 });
    return notifications.map(n => n.toObject() as INotification);
  }

  async findByUserId(userId: string | Types.ObjectId): Promise<INotification[]> {
    const notifications = await this.model
      .find({ usersInvolved: new Types.ObjectId(userId.toString()), isArchived: false })
      .populate('usersInvolved')
      .sort({ createdAt: -1 });
    return notifications.map(n => n.toObject() as INotification);
  }

  async findUnreadByUserId(userId: string | Types.ObjectId): Promise<INotification[]> {
    const notifications = await this.model
      .find({ usersInvolved: new Types.ObjectId(userId.toString()), isRead: false, isArchived: false })
      .populate('usersInvolved')
      .sort({ createdAt: -1 });
    return notifications.map(n => n.toObject() as INotification);
  }

  async countUnread(userId: string | Types.ObjectId): Promise<number> {
    return this.model.countDocuments({
      usersInvolved: new Types.ObjectId(userId.toString()),
      isRead: false,
      isArchived: false,
    });
  }

  async findByGroupId(groupId: string): Promise<INotification[]> {
    const notifications = await this.model
      .find({ groupId })
      .populate('usersInvolved')
      .sort({ createdAt: -1 });
    return notifications.map(n => n.toObject() as INotification);
  }

  async updateById(id: string | Types.ObjectId, data: Partial<INotification>): Promise<INotification | null> {
    const notification = await this.model
      .findByIdAndUpdate(id, { ...data, updatedAt: new Date() }, { new: true });
    return notification ? (notification.toObject() as INotification) : null;
  }

  async markAsRead(id: string | Types.ObjectId): Promise<INotification | null> {
    return this.updateById(id, { isRead: true });
  }

  async markAsArchived(id: string | Types.ObjectId): Promise<INotification | null> {
    return this.updateById(id, { isArchived: true });
  }

  async markGroupAsRead(groupId: string): Promise<any> {
    return this.model.updateMany(
      { groupId },
      { isRead: true, updatedAt: new Date() },
    );
  }

  async markGroupAsArchived(groupId: string): Promise<any> {
    return this.model.updateMany(
      { groupId },
      { isArchived: true, updatedAt: new Date() },
    );
  }

  async delete(id: string | Types.ObjectId): Promise<INotification | null> {
    const notification = await this.model.findByIdAndDelete(id).populate('usersInvolved');
    return notification ? (notification.toObject() as INotification) : null;
  }

  async deleteByGroupId(groupId: string): Promise<any> {
    return this.model.deleteMany({ groupId });
  }

  async update(id: string | Types.ObjectId, data: Partial<INotification>): Promise<INotification | null> {
    return this.updateById(id, data);
  }

  async deleteMany(ids: (string | Types.ObjectId)[]): Promise<any> {
    return this.model.deleteMany({
      _id: { $in: ids.map(id => new Types.ObjectId(id.toString())) },
    });
  }
}
