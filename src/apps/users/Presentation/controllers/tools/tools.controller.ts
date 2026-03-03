import { Controller, Post, Body, Get, Param, Put, Delete, Query } from '@nestjs/common';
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
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import * as dto from 'src/apps/users/Domain/dto';
import * as useCase from '../../../Application/usecases/collector/tools';

@ApiTags('Tools')
@ApiBearerAuth('JWT-auth')
@Controller('v1/tools')
export class ToolsController {
  constructor(
    private readonly createToolUseCase: useCase.CreateToolUseCase,
    private readonly getToolUseCase: useCase.GetToolUseCase,
    private readonly getToolsByBusinessUnitUseCase: useCase.GetToolsByBusinessUnitUseCase,
    private readonly getToolsGroupedByBusinessUnitUseCase: useCase.GetToolsGroupedByBusinessUnitUseCase,
    private readonly updateToolUseCase: useCase.UpdateToolUseCase,
    private readonly deleteToolUseCase: useCase.DeleteToolUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new tool',
    description: 'Creates a new tool with the provided information',
  })
  @ApiBody({
    description: 'Tool creation data',
    type: dto.CreateToolDto
  })
  @ApiCreatedResponse({ description: 'Tool successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createToolDto: dto.CreateToolDto) {
    return this.createToolUseCase.execute(createToolDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all tools',
    description: 'Retrieves a list of all tools in the system',
  })
  @ApiOkResponse({ description: 'List of tools retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getToolUseCase.executeGetAll();
  }

  @Get('grouped-by-business-unit')
  @ApiOperation({
    summary: 'Get tools grouped by Business Unit',
    description: 'Retrieves all tools grouped by their business unit',
  })
  @ApiOkResponse({ 
    description: 'Tools grouped by business unit retrieved successfully',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          bu: { type: 'string', example: 'MICROSOFT' },
          tools: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                _id: { type: 'string' },
                title: { type: 'string' },
                link: { type: 'string' },
                toolMode: { type: 'array', items: { type: 'string' } },
                active: { type: 'boolean' },
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' }
              }
            }
          }
        }
      }
    }
  })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAllGroupedByBusinessUnit() {
    return this.getToolsGroupedByBusinessUnitUseCase.execute();
  }

  @Get('by-business-unit/:businessUnitId')
  @ApiOperation({
    summary: 'Get tools by Business Unit',
    description: 'Retrieves all tools assigned to a specific business unit',
  })
  @ApiParam({
    name: 'businessUnitId',
    type: 'string',
    description: 'The unique identifier of the business unit',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Tools retrieved successfully' })
  @ApiNotFoundResponse({ description: 'Business unit not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findByBusinessUnit(@Param('businessUnitId') businessUnitId: string) {
    return this.getToolsByBusinessUnitUseCase.execute(businessUnitId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get tool by ID',
    description: 'Retrieves a specific tool by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Tool found and returned' })
  @ApiNotFoundResponse({ description: 'Tool not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getToolUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a tool',
    description: 'Updates an existing tool with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Tool update data (all fields optional)',
    type: dto.UpdateToolDto
  })
  @ApiOkResponse({ description: 'Tool successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Tool not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateToolDto: dto.UpdateToolDto) {
    return this.updateToolUseCase.execute(id, updateToolDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a tool',
    description: 'Performs a soft delete on a tool (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Tool successfully deleted' })
  @ApiNotFoundResponse({ description: 'Tool not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteToolUseCase.execute(id);
  }
}