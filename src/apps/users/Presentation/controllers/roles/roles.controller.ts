import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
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
} from '@nestjs/swagger';
import * as dto from 'src/apps/users/Domain/dto';
import * as useCase from '../../../Application/usecases/collector/roles';

@ApiTags('Roles')
@ApiBearerAuth('JWT-auth')
@Controller('v1/roles')
export class RolesController {
  constructor(
    private readonly createRoleUseCase: useCase.CreateRoleUseCase,
    private readonly getRoleUseCase: useCase.GetRoleUseCase,
    private readonly updateRoleUseCase: useCase.UpdateRoleUseCase,
    private readonly deleteRoleUseCase: useCase.DeleteRoleUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new role',
    description: 'Creates a new role with the provided information',
  })
  @ApiBody({
    description: 'Role creation data',
    type: dto.CreateRoleDto
  })
  @ApiCreatedResponse({ description: 'Role successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createRoleDto: dto.CreateRoleDto) {
    return this.createRoleUseCase.execute(createRoleDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all roles',
    description: 'Retrieves a list of all roles in the system',
  })
  @ApiOkResponse({ description: 'List of roles retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getRoleUseCase.executeGetAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get role by ID',
    description: 'Retrieves a specific role by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the role',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Role found and returned' })
  @ApiNotFoundResponse({ description: 'Role not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getRoleUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a role',
    description: 'Updates an existing role with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the role to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Role update data (all fields optional)',
    type: dto.UpdateRoleDto
  })
  @ApiOkResponse({ description: 'Role successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Role not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateRoleDto: dto.UpdateRoleDto) {
    return this.updateRoleUseCase.execute(id, updateRoleDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a role',
    description: 'Performs a soft delete on a role (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the role to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Role successfully deleted' })
  @ApiNotFoundResponse({ description: 'Role not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteRoleUseCase.execute(id);
  }
}
