/**
 * Tool Template Repository Interface
 * Defines the contract for tool template data operations
 */
export interface IToolTemplateRepository<T = any> {
  /**
   * Create a new tool template
   * @param data - Tool template data
   * @returns Promise with created tool template
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active tool templates
   * @param filter - Optional filter criteria
   * @returns Promise with array of tool templates
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific tool template by ID with populated tools
   * @param id - Tool template ID
   * @returns Promise with tool template or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Update a tool template
   * @param id - Tool template ID
   * @param data - Data to update
   * @returns Promise with updated tool template
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable a tool template (soft delete)
   * @param id - Tool template ID
   * @returns Promise with disabled tool template
   */
  disable(id: string): Promise<T | null>;
}
