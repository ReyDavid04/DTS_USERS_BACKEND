/**
 * Department Repository Interface
 * Defines the contract for department data operations
 */
export interface IDepartmentRepository<T = any> {
  /**
   * Create a new department
   * @param data - Department data
   * @returns Promise with created department
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active departments
   * @param filter - Optional filter criteria
   * @returns Promise with array of departments
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific department by ID
   * @param id - Department ID
   * @returns Promise with department or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Update a department
   * @param id - Department ID
   * @param data - Data to update
   * @returns Promise with updated department
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a department (soft delete)
   * @param id - Department ID
   * @returns Promise with disabled department
   */
  disable(id: string): Promise<T | null>;
}
