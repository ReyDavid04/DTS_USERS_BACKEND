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
import * as useCase from '../../../Application/usecases/collector/department';

@ApiTags('Departments')
@ApiBearerAuth('JWT-auth')
@Controller('v1/departments')
export class DepartmentsController {
  constructor(
    private readonly createDepartmentUseCase: useCase.CreateDepartmentUseCase,
    private readonly getDepartmentUseCase: useCase.GetDepartmentUseCase,
    private readonly updateDepartmentUseCase: useCase.UpdateDepartmentUseCase,
    private readonly deleteDepartmentUseCase: useCase.DeleteDepartmentUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new department',
    description: 'Creates a new department with the provided information',
  })
  @ApiBody({
    description: 'Department creation data',
    type: dto.CreateDepartmentDto
  })
  @ApiCreatedResponse({ description: 'Department successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createDepartmentDto: dto.CreateDepartmentDto) {
    return this.createDepartmentUseCase.execute(createDepartmentDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all departments',
    description: 'Retrieves a list of all departments in the system',
  })
  @ApiOkResponse({ description: 'List of departments retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getDepartmentUseCase.executeGetAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get department by ID',
    description: 'Retrieves a specific department by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the department',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Department found and returned' })
  @ApiNotFoundResponse({ description: 'Department not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getDepartmentUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a department',
    description: 'Updates an existing department with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the department to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Department update data (all fields optional)',
    type: dto.UpdateDepartmentDto
  })
  @ApiOkResponse({ description: 'Department successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Department not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateDepartmentDto: dto.UpdateDepartmentDto) {
    return this.updateDepartmentUseCase.execute(id, updateDepartmentDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a department',
    description: 'Performs a soft delete on a department (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the department to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Department successfully deleted' })
  @ApiNotFoundResponse({ description: 'Department not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteDepartmentUseCase.execute(id);
  }
}
