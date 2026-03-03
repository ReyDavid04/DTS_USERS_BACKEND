import { Controller, Post, Body, Get, Param, Put, Delete, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiQuery,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import * as useCase from 'src/apps/users/Application/usecases/collector/images';
import * as dto from '../../../Domain/dto';

@ApiTags('Images')
@ApiBearerAuth('JWT-auth')
@Controller('v1/images')
export class ImagesController {
  constructor(
    private readonly createImageUseCase: useCase.CreateImageUseCase,
    private readonly getImageUseCase: useCase.GetImageUseCase,
    private readonly updateImageUseCase: useCase.UpdateImageUseCase,
    private readonly deleteImageUseCase: useCase.DeleteImageUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new image',
    description: 'Upload and create a new image with base64 encoded data'
  })
  @ApiBody({
    description: 'Image creation data',
    type: dto.CreateImageDto
  })
  @ApiCreatedResponse({ description: 'Image successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createImageDto: dto.CreateImageDto) {
    return this.createImageUseCase.execute(createImageDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all images',
    description: 'Retrieves a list of all images in the system',
  })
  @ApiQuery({
    name: 'userId',
    type: 'string',
    description: 'Filter images by user ID (uploaded by)',
    required: false,
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'List of images retrieved successfully' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findAll(@Query('userId') userId?: string) {
    if (userId) {
      return this.getImageUseCase.executeGetByUserId(userId);
    }
    return this.getImageUseCase.executeGetAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get image by ID',
    description: 'Retrieves a specific image by its unique identifier',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the image',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Image found and returned' })
  @ApiNotFoundResponse({ description: 'Image not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async findOne(@Param('id') id: string) {
    return this.getImageUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update an image',
    description: 'Updates an existing image with the provided information',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the image',
    example: '507f191e810c19729de860ea',
  })
  @ApiBody({
    description: 'Image update data',
    type: dto.UpdateImageDto,
  })
  @ApiOkResponse({ description: 'Image successfully updated' })
  @ApiNotFoundResponse({ description: 'Image not found' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async update(@Param('id') id: string, @Body() updateImageDto: dto.UpdateImageDto) {
    return this.updateImageUseCase.execute(id, updateImageDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Disable an image',
    description: 'Soft delete - disables an image by setting active to false',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the image',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Image successfully disabled' })
  @ApiNotFoundResponse({ description: 'Image not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async disable(@Param('id') id: string) {
    return this.deleteImageUseCase.execute(id);
  }

  @Delete(':id/hard')
  @ApiOperation({
    summary: 'Delete an image permanently',
    description: 'Hard delete - permanently removes an image from the database',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The unique identifier of the image',
    example: '507f191e810c19729de860ea',
  })
  @ApiOkResponse({ description: 'Image successfully deleted' })
  @ApiNotFoundResponse({ description: 'Image not found' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async delete(@Param('id') id: string) {
    return this.deleteImageUseCase.executeHardDelete(id);
  }
}
