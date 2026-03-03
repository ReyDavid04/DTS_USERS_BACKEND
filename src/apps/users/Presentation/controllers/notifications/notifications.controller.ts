import { Controller, Post, Get, Param, Put, Delete, Body } from '@nestjs/common';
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
import { CreateNotificationDto, UpdateNotificationDto } from '../../../Domain/dto/notifications/notification.dto';
import * as useCases from '../../../Application/usecases/collector/notifications';
import { WinstonService } from 'src/shared/Wiston/winston.service';

@ApiTags('Notifications')
@ApiBearerAuth('JWT-auth')
@Controller('v1/notifications')
export class NotificationsController {
  constructor(
    private readonly createNotificationUseCase: useCases.CreateNotificationUseCase,
    private readonly getUserNotificationsUseCase: useCases.GetUserNotificationsUseCase,
    private readonly getUnreadNotificationsUseCase: useCases.GetUnreadNotificationsUseCase,
    private readonly countUnreadNotificationsUseCase: useCases.CountUnreadNotificationsUseCase,
    private readonly getNotificationUseCase: useCases.GetNotificationUseCase,
    private readonly updateNotificationUseCase: useCases.UpdateNotificationUseCase,
    private readonly markNotificationAsReadUseCase: useCases.MarkNotificationAsReadUseCase,
    private readonly markGroupAsReadUseCase: useCases.MarkGroupAsReadUseCase,
    private readonly archiveNotificationUseCase: useCases.ArchiveNotificationUseCase,
    private readonly archiveGroupUseCase: useCases.ArchiveGroupUseCase,
    private readonly deleteNotificationUseCase: useCases.DeleteNotificationUseCase,
    private readonly deleteNotificationGroupUseCase: useCases.DeleteNotificationGroupUseCase,
    private readonly cleanOrphanReferencesUseCase: useCases.CleanOrphanReferencesUseCase,
    private readonly logger: WinstonService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new notification',
    description: 'Creates a new notification and sends it to specified users',
  })
  @ApiBody({
    description: 'Notification creation data',
    type: CreateNotificationDto,
  })
  @ApiCreatedResponse({ description: 'Notification successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  async create(@Body() createNotificationDto: CreateNotificationDto) {
    try {
      this.logger.log(`[NotificationsController] POST /v1/notifications - Creando notificación: ${createNotificationDto.title}`);
      const result = await this.createNotificationUseCase.execute(createNotificationDto);
      return result;
    } catch (error) {
      this.logger.error(`[NotificationsController] Error en POST /v1/notifications: ${error.message}`);
      throw error;
    }
  }

  @Get('user/:userId')
  @ApiOperation({
    summary: 'Get user notifications',
    description: 'Retrieves all notifications for a specific user',
  })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiOkResponse({ description: 'Notifications retrieved successfully' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async getUserNotifications(@Param('userId') userId: string) {
    return this.getUserNotificationsUseCase.execute(userId);
  }

  @Get('user/:userId/unread')
  @ApiOperation({
    summary: 'Get unread notifications',
    description: 'Retrieves all unread notifications for a specific user',
  })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiOkResponse({ description: 'Unread notifications retrieved successfully' })
  async getUnreadNotifications(@Param('userId') userId: string) {
    return this.getUnreadNotificationsUseCase.execute(userId);
  }

  @Get('user/:userId/unread/count')
  @ApiOperation({
    summary: 'Count unread notifications',
    description: 'Returns the count of unread notifications for a user',
  })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiOkResponse({ description: 'Unread count retrieved successfully' })
  async countUnreadNotifications(@Param('userId') userId: string) {
    return {
      unreadCount: await this.countUnreadNotificationsUseCase.execute(userId),
    };
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get notification by ID',
    description: 'Retrieves a specific notification',
  })
  @ApiParam({ name: 'id', description: 'Notification ID' })
  @ApiOkResponse({ description: 'Notification retrieved successfully' })
  @ApiNotFoundResponse({ description: 'Notification not found' })
  async getNotification(@Param('id') id: string) {
    return this.getNotificationUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update notification',
    description: 'Updates a notification (mark as read, archive, etc)',
  })
  @ApiParam({ name: 'id', description: 'Notification ID' })
  @ApiBody({
    description: 'Update data',
    type: UpdateNotificationDto,
  })
  @ApiOkResponse({ description: 'Notification updated successfully' })
  @ApiNotFoundResponse({ description: 'Notification not found' })
  async updateNotification(
    @Param('id') id: string,
    @Body() updateNotificationDto: UpdateNotificationDto,
  ) {
    return this.updateNotificationUseCase.execute(id, updateNotificationDto);
  }

  @Put(':id/read')
  @ApiOperation({
    summary: 'Mark notification as read',
    description: 'Marks a specific notification as read',
  })
  @ApiParam({ name: 'id', description: 'Notification ID' })
  @ApiOkResponse({ description: 'Notification marked as read' })
  @ApiNotFoundResponse({ description: 'Notification not found' })
  async markAsRead(
    @Param('id') id: string,
  ) {
    return this.markNotificationAsReadUseCase.execute(id);
  }

  @Put('group/:groupId/read')
  @ApiOperation({
    summary: 'Mark group as read',
    description: 'Marks all notifications in a group as read',
  })
  @ApiParam({ name: 'groupId', description: 'Group ID' })
  @ApiOkResponse({ description: 'Group marked as read' })
  async markGroupAsRead(@Param('groupId') groupId: string) {
    return this.markGroupAsReadUseCase.execute(groupId);
  }

  @Put(':id/archive')
  @ApiOperation({
    summary: 'Archive notification',
    description: 'Archives a specific notification',
  })
  @ApiParam({ name: 'id', description: 'Notification ID' })
  @ApiOkResponse({ description: 'Notification archived' })
  @ApiNotFoundResponse({ description: 'Notification not found' })
  async archiveNotification(@Param('id') id: string) {
    return this.archiveNotificationUseCase.execute(id);
  }

  @Put('group/:groupId/archive')
  @ApiOperation({
    summary: 'Archive group',
    description: 'Archives all notifications in a group',
  })
  @ApiParam({ name: 'groupId', description: 'Group ID' })
  @ApiOkResponse({ description: 'Group archived' })
  async archiveGroup(@Param('groupId') groupId: string) {
    return this.archiveGroupUseCase.execute(groupId);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete notification',
    description: 'Deletes a specific notification',
  })
  @ApiParam({ name: 'id', description: 'Notification ID' })
  @ApiOkResponse({ description: 'Notification deleted successfully' })
  @ApiNotFoundResponse({ description: 'Notification not found' })
  async deleteNotification(
    @Param('id') id: string,
  ) {
    return this.deleteNotificationUseCase.execute(id, id);
  }

  @Delete('group/:groupId')
  @ApiOperation({
    summary: 'Delete notification group',
    description: 'Deletes all notifications in a group',
  })
  @ApiParam({ name: 'groupId', description: 'Group ID' })
  @ApiOkResponse({ description: 'Group deleted successfully' })
  async deleteNotificationGroup(@Param('groupId') groupId: string) {
    return this.deleteNotificationGroupUseCase.execute(groupId, groupId);
  }

  @Post('user/:userId/clean-orphans')
  @ApiOperation({
    summary: 'Clean orphan references',
    description: 'Removes references to notifications that were deleted by TTL',
  })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiOkResponse({ description: 'Orphan references cleaned' })
  async cleanOrphanReferences(@Param('userId') userId: string) {
    return this.cleanOrphanReferencesUseCase.execute(userId);
  }
}
