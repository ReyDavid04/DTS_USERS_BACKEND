import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import * as useCase from 'src/apps/users/Application/usecases/collector/images';
import * as dto from '../../../Domain/dto';
import { IMAGE_PATTERNS } from '../patterns';

@Controller()
export class ImagesMicroserviceController {
  constructor(
    private readonly createImageUseCase: useCase.CreateImageUseCase,
    private readonly getImageUseCase: useCase.GetImageUseCase,
    private readonly updateImageUseCase: useCase.UpdateImageUseCase,
    private readonly deleteImageUseCase: useCase.DeleteImageUseCase,
  ) {}

  /**
   * Health check
   */
  @MessagePattern(IMAGE_PATTERNS.HEALTH_CHECK)
  healthCheck() {
    return { status: 'ok', service: 'images', timestamp: new Date().toISOString() };
  }

  /**
   * Create a new image
   * Pattern: image.create
   * Payload: CreateImageDto
   */
  @MessagePattern(IMAGE_PATTERNS.CREATE_IMAGE)
  async createImage(@Payload() createImageDto: dto.CreateImageDto) {
    return this.createImageUseCase.execute(createImageDto);
  }

  /**
   * Get all images
   * Pattern: image.getAll
   * Payload: { filter?: Record<string, any> }
   */
  @MessagePattern(IMAGE_PATTERNS.GET_ALL_IMAGES)
  async getAllImages(@Payload() payload?: { filter?: Record<string, any> }) {
    return this.getImageUseCase.executeGetAll(payload?.filter);
  }

  /**
   * Get image by ID
   * Pattern: image.get
   * Payload: { id: string }
   */
  @MessagePattern(IMAGE_PATTERNS.GET_IMAGE)
  async getImage(@Payload() payload: { id: string }) {
    return this.getImageUseCase.execute(payload.id);
  }

  /**
   * Get images by User ID
   * Pattern: image.getByUser
   * Payload: { userId: string, filter?: Record<string, any> }
   */
  @MessagePattern(IMAGE_PATTERNS.GET_IMAGES_BY_USER)
  async getImagesByUser(@Payload() payload: { userId: string; filter?: Record<string, any> }) {
    return this.getImageUseCase.executeGetByUserId(payload.userId, payload.filter);
  }

  /**
   * Update image
   * Pattern: image.update
   * Payload: { id: string, data: UpdateImageDto }
   */
  @MessagePattern(IMAGE_PATTERNS.UPDATE_IMAGE)
  async updateImage(@Payload() payload: { id: string; data: dto.UpdateImageDto }) {
    return this.updateImageUseCase.execute(payload.id, payload.data);
  }

  /**
   * Delete image (soft delete)
   * Pattern: image.delete
   * Payload: { id: string }
   */
  @MessagePattern(IMAGE_PATTERNS.DELETE_IMAGE)
  async deleteImage(@Payload() payload: { id: string }) {
    return this.deleteImageUseCase.execute(payload.id);
  }

  /**
   * Hard delete image (permanent)
   * Pattern: image.hardDelete
   * Payload: { id: string }
   */
  @MessagePattern(IMAGE_PATTERNS.HARD_DELETE_IMAGE)
  async hardDeleteImage(@Payload() payload: { id: string }) {
    return this.deleteImageUseCase.executeHardDelete(payload.id);
  }
}
