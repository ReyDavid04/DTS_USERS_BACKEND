/**
 * Image Repository Interface
 * Defines the contract for image data operations
 */
export interface IImageRepository<T = any> {
  /**
   * Create a new image
   * @param data - Image data
   * @returns Promise with created image
   */
  create(data: Partial<T>): Promise<T>;

  /**
   * Retrieve all active images
   * @param filter - Optional filter criteria
   * @returns Promise with array of images
   */
  findAll(filter?: Record<string, any>): Promise<T[]>;

  /**
   * Retrieve a specific image by ID
   * @param id - Image ID
   * @returns Promise with image or null
   */
  findById(id: string): Promise<T | null>;

  /**
   * Retrieve images by user ID (uploaded by user)
   * @param userId - User ID who uploaded the images
   * @param filter - Optional filter criteria
   * @returns Promise with array of images
   */
  findByUserId(userId: string, filter?: Record<string, any>): Promise<T[]>;

  /**
   * Update an image
   * @param id - Image ID
   * @param data - Data to update
   * @returns Promise with updated image
   */
  update(id: string, data: Partial<T>): Promise<T | null>;

  /**
   * Disable an image (soft delete)
   * @param id - Image ID
   * @returns Promise with disabled image
   */
  disable(id: string): Promise<T | null>;

  /**
   * Delete an image permanently
   * @param id - Image ID
   * @returns Promise with boolean indicating success
   */
  delete(id: string): Promise<boolean>;
}
