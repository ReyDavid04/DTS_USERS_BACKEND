import { Controller, Post, Body, Get, Param, Put, Delete, Patch, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import * as useCase from 'src/apps/users/Application/usecases/collector/users';
import * as dto from '../../../Domain/dto';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('v1/users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: useCase.CreateUserUseCase,
    private readonly getUserUseCase: useCase.GetUserUseCase,
    private readonly updateUserUseCase: useCase.UpdateUserUseCase,
    private readonly applyToolTemplateUseCase: useCase.ApplyToolTemplateUseCase,
    private readonly deleteUserUseCase: useCase.DeleteUserUseCase,
    private readonly changePasswordUseCase: useCase.ChangePasswordUseCase,
    private readonly updateUserProfileImageUseCase: useCase.UpdateUserProfileImageUseCase,
    private readonly addToolsToUserUseCase: useCase.AddToolsToUserUseCase,
    private readonly removeToolsFromUserUseCase: useCase.RemoveToolsFromUserUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new user',
    description: 'Creates a new user with the provided information'
  })
  @ApiBody({
    description: 'User creation data',
    type: dto.CreateUserDto
  })
  @ApiCreatedResponse({ description: 'User successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data or email already exists' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createUserDto: dto.CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all users with pagination and filters',
    description: 'Retrieves a paginated list of users with support for filtering by username and clock number',
  })
  @ApiQuery({
    name: 'page',
    type: 'number',
    description: 'Page number (0-indexed)',
    required: false,
    example: 0,
  })
  @ApiQuery({
    name: 'limit',
    type: 'number',
    description: 'Number of users per page',
    required: false,
    example: 10,
  })
  @ApiQuery({
    name: 'username',
    type: 'string',
    description: 'Filter users by username (partial match, case-insensitive)',
    required: false,
    example: 'john',
  })
  @ApiQuery({
    name: 'clock',
    type: 'number',
    description: 'Filter users by clock number',
    required: false,
    example: 12345,
  })
  @ApiQuery({
    name: 'businessUnitId',
    type: 'string',
    description: 'Filter users by Business Unit ID',
    required: false,
    example: '507f191e810c19729de860ea',
  })
  @ApiQuery({
    name: 'departmentId',
    type: 'string',
    description: 'Filter users by Department ID',
    required: false,
    example: '507f191e810c19729de860ea',
  })
  @ApiQuery({
    name: 'roleId',
    type: 'string',
    description: 'Filter users by Role ID',
    required: false,
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Paginated list of users retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('username') username?: string,
    @Query('clock') clock?: string,
    @Query('businessUnitId') businessUnitId?: string,
    @Query('departmentId') departmentId?: string,
    @Query('roleId') roleId?: string,
  ) {
    // Si hay filtros de relaciones, usar los métodos específicos
    if (businessUnitId) {
      return this.getUserUseCase.executeGetByBusinessUnitId(businessUnitId);
    }
    if (departmentId) {
      return this.getUserUseCase.executeGetByDepartmentId(departmentId);
    }
    if (roleId) {
      return this.getUserUseCase.executeGetByRoleId(roleId);
    }

    // Parsear y validar parámetros de paginación
    const pageNum = page ? Math.max(0, parseInt(page, 10)) : 0;
    const limitNum = limit ? Math.max(1, parseInt(limit, 10)) : 10;
    const clockNum = clock ? parseInt(clock, 10) : undefined;

    // Pasar filtros al use case
    return this.getUserUseCase.executeGetAll({
      page: pageNum,
      limit: limitNum,
      username: username || undefined,
      clock: clockNum,
    });
  }

  @Post('by-ids')
  @ApiOperation({
    summary: 'Get users by IDs',
    description: 'Retrieves multiple users by their IDs',
  })
  @ApiBody({
    description: 'Array of user IDs',
    type: dto.GetUsersByIdsDto,
  })
  @ApiOkResponse({ description: 'Users retrieved successfully' })
  @ApiBadRequestResponse({ description: 'Invalid IDs provided' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findByIds(@Body() getUsersByIdsDto: dto.GetUsersByIdsDto) {
    return this.getUserUseCase.executeGetByIds(getUsersByIdsDto.ids);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get user by ID',
    description: 'Retrieves a specific user by their unique identifier with all related data',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'User found and returned with all relations' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getUserUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a user',
    description: 'Updates an existing user with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the user to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'User update data (all fields optional)',
    type: dto.UpdateUserDto
  })
  @ApiOkResponse({ description: 'User successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateUserDto: any) {
    return this.updateUserUseCase.execute(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a user',
    description: 'Performs a soft delete on a user (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the user to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'User successfully deleted' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteUserUseCase.execute(id)
  }

  @Post(':userId/apply-tool-template')
  @ApiOperation({
    summary: 'Apply tool template to user',
    description: 'Applies a tool template configuration to a specific user',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Tool template ID to apply',
    type: dto.ApplyToolTemplateDto
  })
  @ApiOkResponse({ description: 'Tool template successfully applied to user' })
  @ApiBadRequestResponse({ description: 'Invalid template ID or user ID' })
  @ApiNotFoundResponse({ description: 'User or tool template not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async applyToolTemplate(
    @Param('userId') userId: string,
    @Body('toolTemplateId') toolTemplateId: string,
  ) {
    return this.applyToolTemplateUseCase.execute(userId, toolTemplateId);
  }

  @Patch(':userId/change-password')
  @ApiOperation({
    summary: 'Change user password',
    description: 'Changes the password for an existing user with current password verification',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Current and new password data',
    type: dto.ChangePasswordDto
  })
  @ApiOkResponse({ description: 'Password successfully changed' })
  @ApiBadRequestResponse({ description: 'Invalid current password or validation failed' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async changePassword(
    @Param('userId') userId: string,
    @Body() changePasswordDto: dto.ChangePasswordDto,
  ) {
    return this.changePasswordUseCase.execute(
      userId,
      changePasswordDto.currentPassword,
      changePasswordDto.newPassword,
    );
  }

  @Patch(':userId/profile-image')
  @ApiOperation({
    summary: 'Update user profile image',
    description: 'Sets or updates the profile image for a user',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Image ID to set as profile image',
    type: dto.UpdateUserProfileImageDto
  })
  @ApiOkResponse({ description: 'Profile image successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid image ID' })
  @ApiNotFoundResponse({ description: 'User or image not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async updateProfileImage(
    @Param('userId') userId: string,
    @Body() updateProfileImageDto: dto.UpdateUserProfileImageDto,
  ) {
    return this.updateUserProfileImageUseCase.execute(userId, updateProfileImageDto.imageId);
  }

  @Delete(':userId/profile-image')
  @ApiOperation({
    summary: 'Remove user profile image',
    description: 'Removes the profile image from a user',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Profile image successfully removed' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async removeProfileImage(@Param('userId') userId: string) {
    return this.updateUserProfileImageUseCase.executeRemoveProfileImage(userId);
  }

  @Post(':userId/tools/add')
  @ApiOperation({
    summary: 'Add tools to user',
    description: 'Adds multiple tools to a user. If the user already has some tools, they are ignored and only new ones are added.',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Array of tool IDs to add to the user',
    type: dto.AddToolsToUserDto
  })
  @ApiOkResponse({ description: 'Tools successfully added to user' })
  @ApiBadRequestResponse({ description: 'Invalid tool IDs or empty array' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async addToolsToUser(
    @Param('userId') userId: string,
    @Body() addToolsDto: dto.AddToolsToUserDto,
  ) {
    return this.addToolsToUserUseCase.execute(userId, addToolsDto.toolIds);
  }

  @Post(':userId/tools/remove')
  @ApiOperation({
    summary: 'Remove tools from user',
    description: 'Removes multiple tools from a user by their IDs.',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Array of tool IDs to remove from the user',
    type: dto.RemoveToolsFromUserDto
  })
  @ApiOkResponse({ description: 'Tools successfully removed from user' })
  @ApiBadRequestResponse({ description: 'Invalid tool IDs or empty array' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async removeToolsFromUser(
    @Param('userId') userId: string,
    @Body() removeToolsDto: dto.RemoveToolsFromUserDto,
  ) {
    return this.removeToolsFromUserUseCase.execute(userId, removeToolsDto.toolIds);
  }

  @Get(':userId/tools')
  @ApiOperation({
    summary: 'Get user tools',
    description: 'Retrieves all tools assigned to a specific user',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'User tools retrieved successfully' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async getUserTools(@Param('userId') userId: string) {
    return this.getUserUseCase.executeGetUserTools(userId);
  }

  @Get(':userId/roles')
  @ApiOperation({
    summary: 'Get user roles',
    description: 'Retrieves all roles assigned to a specific user',
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    description: 'The unique identifier of the user',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'User roles retrieved successfully' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async getUserRoles(@Param('userId') userId: string) {
    return this.getUserUseCase.executeGetUserRoles(userId);
  }
}
