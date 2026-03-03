/**
 * Tool Repository Interface
 * Defines the contract for tool data operations
 */
export interface IToolRepository<T = any> {
  /**
   * Create a new tool
   * @param data - Tool data
   * @returns Promise with created tool
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active tools
   * @param filter - Optional filter criteria
   * @returns Promise with array of tools
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific tool by ID
   * @param id - Tool ID
   * @returns Promise with tool or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Retrieve tools by Business Unit ID
   * @param businessUnitId - Business Unit ID
   * @param filter - Optional filter criteria
   * @returns Promise with array of tools
   */
  findByBusinessUnitId(businessUnitId: string, filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve all tools grouped by Business Unit
   * @param filter - Optional filter criteria
   * @returns Promise with array of business units with their tools
   */
  findAllGroupedByBusinessUnit(filter?: Record<string, any>): Promise<any[]>;

  /**
   * Update a tool
   * @param id - Tool ID
   * @param data - Data to update
   * @returns Promise with updated tool
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a tool (soft delete)
   * @param id - Tool ID
   * @returns Promise with disabled tool
   */
  disable(id: string): Promise<T | null>;
}
