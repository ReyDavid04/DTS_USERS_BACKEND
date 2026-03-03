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
import * as useCase from '../../../Application/usecases/collector/tools-template';

@ApiTags('Tool Templates')
@ApiBearerAuth('JWT-auth')
@Controller('v1/tool-templates')
export class ToolTemplatesController {
  constructor(
    private readonly createToolUseCase: useCase.CreateToolTemplateUseCase,
    private readonly getToolUseCase: useCase.GetToolTemplateUseCase,
    private readonly updateToolUseCase: useCase.UpdateToolTemplateUseCase,
    private readonly deleteToolUseCase: useCase.DeleteToolTemplateUseCase,
  ) { }

  @Post()
  @ApiOperation({
    summary: 'Create a new tool template',
    description: 'Creates a new tool template with the provided information',
  })
  @ApiBody({
    description: 'Tool template creation data',
    type: dto.CreateToolTemplateDto
  })
  @ApiCreatedResponse({ description: 'Tool template successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createToolTemplateDto: dto.CreateToolTemplateDto) {
    return this.createToolUseCase.execute(createToolTemplateDto)
  }

  @Get()
  @ApiOperation({
    summary: 'Get all tool templates',
    description: 'Retrieves a list of all tool templates in the system',
  })
  @ApiOkResponse({ description: 'List of tool templates retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getToolUseCase.executeGetAll()
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get tool template by ID',
    description: 'Retrieves a specific tool template by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool template',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Tool template found and returned' })
  @ApiNotFoundResponse({ description: 'Tool template not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getToolUseCase.execute(id)
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a tool template',
    description: 'Updates an existing tool template with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool template to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Tool template update data (all fields optional)',
    type: dto.UpdateToolTemplateDto
  })
  @ApiOkResponse({ description: 'Tool template successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Tool template not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateToolTemplateDto: dto.UpdateToolTemplateDto) {
    return this.updateToolUseCase.execute(id, updateToolTemplateDto)
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a tool template',
    description: 'Performs a soft delete on a tool template (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the tool template to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Tool template successfully deleted' })
  @ApiNotFoundResponse({ description: 'Tool template not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteToolUseCase.execute(id)
  }
}
