/**
 * Roles Repository Interface
 * Defines the contract for role data operations
 */
export interface IRoleRepository<T = any> {
  /**
   * Create a new role
   * @param data - Role data
   * @returns Promise with created role
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active roles
   * @param filter - Optional filter criteria
   * @returns Promise with array of roles
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific role by ID
   * @param id - Role ID
   * @returns Promise with role or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Update a role
   * @param id - Role ID
   * @param data - Data to update
   * @returns Promise with updated role
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a role (soft delete)
   * @param id - Role ID
   * @returns Promise with disabled role
   */
  disable(id: string): Promise<T | null>;
}
