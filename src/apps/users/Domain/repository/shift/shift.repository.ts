/**
 * Shift Repository Interface
 * Defines the contract for shift data operations
 */
export interface IShiftRepository<T = any> {
  /**
   * Create a new shift
   * @param data - Shift data
   * @returns Promise with created shift
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active shifts
   * @param filter - Optional filter criteria
   * @returns Promise with array of shifts
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific shift by ID
   * @param id - Shift ID
   * @returns Promise with shift or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Update a shift
   * @param id - Shift ID
   * @param data - Data to update
   * @returns Promise with updated shift
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a shift (soft delete)
   * @param id - Shift ID
   * @returns Promise with disabled shift
   */
  disable(id: string): Promise<T | null>;
}
