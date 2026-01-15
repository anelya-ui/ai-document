import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { WorkflowService } from './workflow.service';

@ApiTags('workflow')
@Controller('workflow')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WorkflowController {
  constructor(private readonly workflowService: WorkflowService) {}

  @Post('start')
  @ApiOperation({ summary: 'Запуск маршрута согласования' })
  start(@Body() data: any) {
    return this.workflowService.startWorkflow(data);
  }

  @Post('approve/:taskId')
  @ApiOperation({ summary: 'Согласование задачи' })
  approve(@Param('taskId') taskId: string, @Body() data: any) {
    return this.workflowService.approveTask(taskId, data);
  }

  @Post('reject/:taskId')
  @ApiOperation({ summary: 'Отклонение задачи' })
  reject(@Param('taskId') taskId: string, @Body() data: any) {
    return this.workflowService.rejectTask(taskId, data);
  }

  @Get('tasks/my')
  @ApiOperation({ summary: 'Получение задач текущего пользователя' })
  getMyTasks() {
    return this.workflowService.getMyTasks();
  }

  @Get('status/:documentId')
  @ApiOperation({ summary: 'Получение статуса маршрута документа' })
  getStatus(@Param('documentId') documentId: string) {
    return this.workflowService.getWorkflowStatus(documentId);
  }
}
