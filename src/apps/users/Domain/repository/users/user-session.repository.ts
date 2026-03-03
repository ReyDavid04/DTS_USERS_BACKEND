import { Types } from 'mongoose';

/**
 * User Session Repository Interface
 * Defines the contract for user session data operations
 * Handles session lifecycle and token management
 */
export interface IUserSessionRepository<T = any> {
  /**
   * Create a new user session
   * @param data - Session data including userId, sessionId, tokens, and metadata
   * @returns Promise with created session
   */
  create(data: {
    userId: Types.ObjectId;
    sessionId: string;
    refreshTokenHash: string;
    ipAddress?: string;
    userAgent?: string;
    expiresAt: Date;
  }): Promise<T>;

  /**
   * Revoke a specific session
   * Marks session as inactive and sets revokedAt timestamp
   * @param sessionId - Session ID to revoke
   * @returns Promise with revoked session
   */
  revoke(sessionId: string): Promise<T | null>;

  /**
   * Revoke all active sessions for a user
   * Marks all active sessions as inactive
   * @param userId - User ID
   * @returns Promise with update result
   */
  revokeAll(userId: string): Promise<any>;
}
