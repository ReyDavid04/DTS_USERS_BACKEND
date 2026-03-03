import { Types } from 'mongoose';

export interface INotification {
  _id?: Types.ObjectId;
  usersInvolved: Types.ObjectId[];
  title: string;
  message: string;
  type?: 'INFO' | 'WARNING' | 'SUCCESS' | 'ERROR';
  category?: 'SYSTEM' | 'BILLING' | 'SECURITY' | 'TASK' | 'MESSAGE' | 'ALERT' | 'OTHER';
  priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL';
  isRead?: boolean;
  isArchived?: boolean;
  link?: string;
  metadata?: Record<string, any>;
  channels?: string[];
  source?: string;
  groupId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
