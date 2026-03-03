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
import * as useCase from '../../../Application/usecases/collector/shift';

@ApiTags('Shifts')
@ApiBearerAuth('JWT-auth')
@Controller('v1/shifts')
export class ShiftsController {
  constructor(
    private readonly createShiftUseCase: useCase.CreateShiftUseCase,
    private readonly getShiftUseCase: useCase.GetShiftUseCase,
    private readonly updateShiftUseCase: useCase.UpdateShiftUseCase,
    private readonly deleteShiftUseCase: useCase.DeleteShiftUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new shift',
    description: 'Creates a new shift with the provided information',
  })
  @ApiBody({
    description: 'Shift creation data',
    type: dto.CreateShiftDto
  })
  @ApiCreatedResponse({ description: 'Shift successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createShiftDto: dto.CreateShiftDto) {
    return this.createShiftUseCase.execute(createShiftDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all shifts',
    description: 'Retrieves a list of all shifts in the system',
  })
  @ApiOkResponse({ description: 'List of shifts retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll() {
    return this.getShiftUseCase.executeGetAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get shift by ID',
    description: 'Retrieves a specific shift by their unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the shift',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Shift found and returned' })
  @ApiNotFoundResponse({ description: 'Shift not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getShiftUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update a shift',
    description: 'Updates an existing shift with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the shift to update',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Shift update data (all fields optional)',
    type: dto.UpdateShiftDto
  })
  @ApiOkResponse({ description: 'Shift successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Shift not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateShiftDto: dto.UpdateShiftDto) {
    return this.updateShiftUseCase.execute(id, updateShiftDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a shift',
    description: 'Performs a soft delete on a shift (marks as inactive)',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the shift to delete',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Shift successfully deleted' })
  @ApiNotFoundResponse({ description: 'Shift not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteShiftUseCase.execute(id);
  }
}
