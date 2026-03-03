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
import * as useCase from 'src/apps/users/Application/usecases/collector/bussines-unit';
import * as dto from '../../../Domain/dto';

@ApiTags('Business Units')
@ApiBearerAuth('JWT-auth')
@Controller('v1/business-units')
export class BusinessUnitsController {
  constructor(
    private readonly createBuUseCase: useCase.CreateBuUseCase,
    private readonly getBuUseCase: useCase.GetBuUseCase,
    private readonly updateBuUseCase: useCase.UpdateBuUseCase,
    private readonly deleteBuUseCase: useCase.DeleteBuUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new business unit',
    description: 'Creates a new business unit with the provided information',
  })
  @ApiBody({
    description: 'Business unit creation data',
    type: dto.CreateBusinessUnitDto
  })
  @ApiCreatedResponse({ description: 'Business unit successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createBuDto: dto.CreateBusinessUnitDto) {
    return this.createBuUseCase.execute(createBuDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all business units',
    description: 'Retrieves a list of all business units in the system',
  })
  @ApiOkResponse({ description: 'List of business units retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getBuUseCase.executeGetAll()
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get business unit by ID',
    description: 'Retrieves a specific business unit by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the business unit',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Business unit found and returned' })
  @ApiNotFoundResponse({ description: 'Business unit not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getBuUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a business unit',
    description: 'Updates an existing business unit with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the business unit to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Business unit update data (all fields optional)',
    type: dto.UpdateBusinessUnitDto
  })
  @ApiOkResponse({ description: 'Business unit successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Business unit not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateBuDto: dto.UpdateBusinessUnitDto) {
    return this.updateBuUseCase.execute(id, updateBuDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a business unit',
    description: 'Performs a soft delete on a business unit (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the business unit to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Business unit successfully deleted' })
  @ApiNotFoundResponse({ description: 'Business unit not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteBuUseCase.execute(id)
  }
}
