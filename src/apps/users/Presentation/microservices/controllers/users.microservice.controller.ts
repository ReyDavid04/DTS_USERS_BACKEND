import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import * as useCase from 'src/apps/users/Application/usecases/collector/users';
import * as dto from '../../../Domain/dto';
import { USER_PATTERNS } from '../patterns';

@Controller()
export class UsersMicroserviceController {
  constructor(
    private readonly createUserUseCase: useCase.CreateUserUseCase,
    private readonly getUserUseCase: useCase.GetUserUseCase,
    private readonly updateUserUseCase: useCase.UpdateUserUseCase,
    private readonly applyToolTemplateUseCase: useCase.ApplyToolTemplateUseCase,
    private readonly deleteUserUseCase: useCase.DeleteUserUseCase,
    private readonly changePasswordUseCase: useCase.ChangePasswordUseCase,
    private readonly updateUserProfileImageUseCase: useCase.UpdateUserProfileImageUseCase,
  ) {}

  /**
   * Health check
   */
  @MessagePattern(USER_PATTERNS.HEALTH_CHECK)
  healthCheck() {
    return { status: 'ok', service: 'users', timestamp: new Date().toISOString() };
  }

  /**
   * Create a new user
   * Pattern: user.create
   * Payload: CreateUserDto
   */
  @MessagePattern(USER_PATTERNS.CREATE_USER)
  async createUser(@Payload() createUserDto: dto.CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  /**
   * Get all users
   * Pattern: user.getAll
   * Payload: {}
   */
  @MessagePattern(USER_PATTERNS.GET_ALL_USERS)
  async getAllUsers() {
    return this.getUserUseCase.executeGetAll();
  }

  /**
   * Get user by ID
   * Pattern: user.get
   * Payload: { id: string }
   */
  @MessagePattern(USER_PATTERNS.GET_USER)
  async getUser(@Payload() payload: { id: string }) {
    return this.getUserUseCase.execute(payload.id);
  }

  /**
   * Get users by multiple IDs
   * Pattern: user.getByIds
   * Payload: { ids: string[] }
   */
  @MessagePattern(USER_PATTERNS.GET_USERS_BY_IDS)
  async getUsersByIds(@Payload() payload: { ids: string[] }) {
    return this.getUserUseCase.executeGetByIds(payload.ids);
  }

  /**
   * Get users by Business Unit ID
   * Pattern: user.getByBusinessUnit
   * Payload: { businessUnitId: string, filter?: Record<string, any> }
   */
  @MessagePattern(USER_PATTERNS.GET_USERS_BY_BUSINESS_UNIT)
  async getUsersByBusinessUnit(@Payload() payload: { businessUnitId: string; filter?: Record<string, any> }) {
    return this.getUserUseCase.executeGetByBusinessUnitId(payload.businessUnitId, payload.filter);
  }

  /**
   * Get users by Department ID
   * Pattern: user.getByDepartment
   * Payload: { departmentId: string, filter?: Record<string, any> }
   */
  @MessagePattern(USER_PATTERNS.GET_USERS_BY_DEPARTMENT)
  async getUsersByDepartment(@Payload() payload: { departmentId: string; filter?: Record<string, any> }) {
    return this.getUserUseCase.executeGetByDepartmentId(payload.departmentId, payload.filter);
  }

  /**
   * Get users by Role ID
   * Pattern: user.getByRole
   * Payload: { roleId: string, filter?: Record<string, any> }
   */
  @MessagePattern(USER_PATTERNS.GET_USERS_BY_ROLE)
  async getUsersByRole(@Payload() payload: { roleId: string; filter?: Record<string, any> }) {
    return this.getUserUseCase.executeGetByRoleId(payload.roleId, payload.filter);
  }

  /**
   * Update user
   * Pattern: user.update
   * Payload: { id: string, data: UpdateUserDto }
   */
  @MessagePattern(USER_PATTERNS.UPDATE_USER)
  async updateUser(@Payload() payload: { id: string; data: any }) {
    return this.updateUserUseCase.execute(payload.id, payload.data);
  }

  /**
   * Delete user (soft delete)
   * Pattern: user.delete
   * Payload: { id: string }
   */
  @MessagePattern(USER_PATTERNS.DELETE_USER)
  async deleteUser(@Payload() payload: { id: string }) {
    return this.deleteUserUseCase.execute(payload.id);
  }

  /**
   * Apply tool template to user
   * Pattern: user.applyToolTemplate
   * Payload: { userId: string, toolTemplateId: string }
   */
  @MessagePattern(USER_PATTERNS.APPLY_TOOL_TEMPLATE)
  async applyToolTemplate(@Payload() payload: { userId: string; toolTemplateId: string }) {
    return this.applyToolTemplateUseCase.execute(payload.userId, payload.toolTemplateId);
  }

  /**
   * Change user password
   * Pattern: user.changePassword
   * Payload: { userId: string, currentPassword: string, newPassword: string }
   */
  @MessagePattern(USER_PATTERNS.CHANGE_PASSWORD)
  async changePassword(@Payload() payload: { userId: string; currentPassword: string; newPassword: string }) {
    return this.changePasswordUseCase.execute(payload.userId, payload.currentPassword, payload.newPassword);
  }

  /**
   * Update user profile image
   * Pattern: user.updateProfileImage
   * Payload: { userId: string, imageId: string }
   */
  @MessagePattern(USER_PATTERNS.UPDATE_PROFILE_IMAGE)
  async updateProfileImage(@Payload() payload: { userId: string; imageId: string }) {
    return this.updateUserProfileImageUseCase.execute(payload.userId, payload.imageId);
  }

  /**
   * Remove user profile image
   * Pattern: user.removeProfileImage
   * Payload: { userId: string }
   */
  @MessagePattern(USER_PATTERNS.REMOVE_PROFILE_IMAGE)
  async removeProfileImage(@Payload() payload: { userId: string }) {
    return this.updateUserProfileImageUseCase.executeRemoveProfileImage(payload.userId);
  }
}
