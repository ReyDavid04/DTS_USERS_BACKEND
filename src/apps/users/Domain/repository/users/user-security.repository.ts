import { Types } from 'mongoose';

/**
 * User Security Repository Interface
 * Defines the contract for user security data operations
 * Handles password management, hashing, and validation
 */
export interface IUserSecurityRepository<T = any> {
  /**
   * Create a new user security record
   * @param userId - User ID
   * @param passwordHash - Hashed password
   * @returns Promise with created security record
   */
  create(userId: Types.ObjectId, passwordHash: string): Promise<T>;

  /**
   * Update user password
   * Hashes new password and maintains history
   * @param userId - User ID
   * @param newHash - New password hash
   * @returns Promise with updated security record
   */
  updatePassword(userId: string, newHash: string): Promise<T | null>;

  /**
   * Validate password against stored hash
   * @param userId - User ID
   * @param plainPassword - Password in plain text
   * @returns Promise<boolean> - True if password matches, false otherwise
   */
  validatePassword(userId: string, plainPassword: string): Promise<boolean>;

  /**
   * Hash a plain password
   * @param plainPassword - Password in plain text
   * @returns Promise with hashed password
   */
  hashPassword(plainPassword: string): Promise<string>;

  /**
   * Get user security record by user ID
   * @param userId - User ID
   * @returns Promise with security record or null
   */
  getByUserId(userId: string): Promise<T | null>;
}
