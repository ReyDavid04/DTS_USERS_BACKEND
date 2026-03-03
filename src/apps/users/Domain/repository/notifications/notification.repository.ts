import { Types } from 'mongoose';

/**
 * Notification Repository Interface
 * Defines the contract for notification data operations
 */
export interface INotificationRepository<T = any> {
  /**
   * Create a new notification
   * @param data - Notification data
   * @returns Promise with created notification
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all notifications
   * @param filter - Optional filter criteria
   * @returns Promise with array of notifications
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific notification by ID
   * @param id - Notification ID
   * @returns Promise with notification or null
   */
  findById(id: string | Types.ObjectId): Promise<T | null>;

  /**
   * Retrieve all notifications for a specific user
   * @param userId - User ID
   * @returns Promise with array of notifications
   */
  findByUserId(userId: string | Types.ObjectId): Promise<T[]>;

  /**
   * Retrieve all unread notifications for a specific user
   * @param userId - User ID
   * @returns Promise with array of unread notifications
   */
  findUnreadByUserId(userId: string | Types.ObjectId): Promise<T[]>;

  /**
   * Count unread notifications for a specific user
   * @param userId - User ID
   * @returns Promise with count of unread notifications
   */
  countUnread(userId: string | Types.ObjectId): Promise<number>;

  /**
   * Retrieve all notifications by group ID
   * @param groupId - Group ID
   * @returns Promise with array of notifications
   */
  findByGroupId(groupId: string): Promise<T[]>;

  /**
   * Update a notification by ID
   * @param id - Notification ID
   * @param data - Data to update
   * @returns Promise with updated notification or null
   */
  updateById(id: string | Types.ObjectId, data: Partial<T>): Promise<T | null>;

  /**
   * Mark a notification as read
   * @param id - Notification ID
   * @returns Promise with updated notification or null
   */
  markAsRead(id: string | Types.ObjectId): Promise<T | null>;

  /**
   * Mark a notification as archived
   * @param id - Notification ID
   * @returns Promise with updated notification or null
   */
  markAsArchived(id: string | Types.ObjectId): Promise<T | null>;

  /**
   * Mark all notifications in a group as read
   * @param groupId - Group ID
   * @returns Promise with update result
   */
  markGroupAsRead(groupId: string): Promise<any>;

  /**
   * Mark all notifications in a group as archived
   * @param groupId - Group ID
   * @returns Promise with update result
   */
  markGroupAsArchived(groupId: string): Promise<any>;

  /**
   * Delete a notification by ID
   * @param id - Notification ID
   * @returns Promise with deleted notification or null
   */
  delete(id: string | Types.ObjectId): Promise<T | null>;

  /**
   * Delete all notifications in a group
   * @param groupId - Group ID
   * @returns Promise with delete result
   */
  deleteByGroupId(groupId: string): Promise<any>;

  /**
   * Update a notification
   * @param id - Notification ID
   * @param data - Data to update
   * @returns Promise with updated notification or null
   */
  update(id: string | Types.ObjectId, data: Partial<T>): Promise<T | null>;

  /**
   * Delete multiple notifications by IDs
   * @param ids - Array of notification IDs
   * @returns Promise with delete result
   */
  deleteMany(ids: (string | Types.ObjectId)[]): Promise<any>;
}
