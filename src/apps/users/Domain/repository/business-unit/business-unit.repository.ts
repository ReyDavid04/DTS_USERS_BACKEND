/**
 * Business Unit Repository Interface
 * Defines the contract for business unit data operations
 */
export interface IBusinessUnitRepository<T = any> {
  /**
   * Create a new business unit
   * @param data - Business unit data
   * @returns Promise with created business unit
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active business units
   * @param filter - Optional filter criteria
   * @returns Promise with array of business units
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific business unit by ID
   * @param id - Business unit ID
   * @returns Promise with business unit or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Update a business unit
   * @param id - Business unit ID
   * @param data - Data to update
   * @returns Promise with updated business unit
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a business unit (soft delete)
   * @param id - Business unit ID
   * @returns Promise with disabled business unit
   */
  disable(id: string): Promise<T | null>;
}
