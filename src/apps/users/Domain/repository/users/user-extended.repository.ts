/**
 * User Repository Interface
 * Defines the contract for user data operations with extended methods
 */
export interface IUserRepository<T = any> {
  /**
   * Create a new user
   * @param data - User data
   * @returns Promise with created user
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active users with pagination and filters
   * @param filters - Optional pagination and filter criteria (page, limit, username, clock)
   * @returns Promise with paginated users response
   */
  findAll(filters?: { page?: number; limit?: number; username?: string; clock?: number }): Promise<any>;

  /**
   * Retrieve a user by ID
   * @param id - User ID
   * @returns Promise with user or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Retrieve a user by ID with all relations populated
   * @param id - User ID
   * @returns Promise with user including related entities or null
   */
  findByIdWithRelations(id: string): Promise<T | null>;

  /**
   * Retrieve a user by email
   * @param email - User email
   * @returns Promise with user or null
   */
  findByEmail(email: string): Promise<T | null>;
  
  /**
   * Retrieve a user by clock number
   * @param clock - User clock number
   * @returns Promise with user or null
   */
  findByClock(clock: number): Promise<T | null>;
  
  /**
   * Update a user
   * @param id - User ID
   * @param data - Data to update
   * @returns Promise with updated user
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a user (soft delete)
   * @param id - User ID
   * @returns Promise with disabled user
   */
  disable(id: string): Promise<T | null>;

  /**
   * Apply a tool template to a user
   * Adds tools from the template that the user doesn't already have
   * @param userId - User ID
   * @param toolTemplateId - Tool template ID
   * @returns Promise with updated user
   */
  applyToolTemplate(userId: string, toolTemplateId: string): Promise<T>;

  /**
   * Get all tools assigned to a user
   * @param userId - User ID
   * @returns Promise with array of tools
   */
  getUserTools(userId: string): Promise<any[]>;

  /**
   * Get tools assigned to a user filtered by business unit
   * @param userId - User ID
   * @param businessUnitId - Business Unit ID to filter by
   * @returns Promise with array of tools matching the business unit
   */
  getUserToolsByBusinessUnit(userId: string, businessUnitId: string): Promise<any[]>;

  /**
   * Retrieve multiple users by their IDs
   * @param ids - Array of user IDs
   * @returns Promise with array of users
   */
  findByIds(ids: string[]): Promise<T[]>;

  /**
   * Retrieve users by Business Unit ID
   * @param businessUnitId - Business Unit ID
   * @param filter - Optional filter criteria
   * @returns Promise with array of users
   */
  findByBusinessUnitId(businessUnitId: string, filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve users by Department ID
   * @param departmentId - Department ID
   * @param filter - Optional filter criteria
   * @returns Promise with array of users
   */
  findByDepartmentId(departmentId: string, filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve users by Role ID
   * @param roleId - Role ID
   * @param filter - Optional filter criteria
   * @returns Promise with array of users
   */
  findByRoleId(roleId: string, filter?: Record<string, any>): Promise<T[]>;

  /**
   * Add tools to a user
   * Only adds tools that the user doesn't already have (ignores duplicates)
   * @param userId - User ID
   * @param toolIds - Array of tool IDs to add
   * @returns Promise with updated user
   */
  addToolsToUser(userId: string, toolIds: string[]): Promise<T>;

  /**
   * Remove tools from a user
   * @param userId - User ID
   * @param toolIds - Array of tool IDs to remove
   * @returns Promise with updated user
   */
  removeToolsFromUser(userId: string, toolIds: string[]): Promise<T>;
}
