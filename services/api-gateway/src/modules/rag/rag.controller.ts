import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RagService } from './rag.service';

@ApiTags('rag')
@Controller('rag')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RagController {
  constructor(private readonly ragService: RagService) {}

  @Post('query')
  @ApiOperation({ summary: 'Поиск и вопросы по документам на естественном языке' })
  async query(@Body() body: { query: string }) {
    return this.ragService.query(body.query);
  }

  @Post('summarize')
  @ApiOperation({ summary: 'Генерация саммари документа' })
  async summarize(@Body() body: { documentId: string }) {
    return this.ragService.summarize(body.documentId);
  }

  @Post('compare')
  @ApiOperation({ summary: 'Сравнение документов' })
  async compare(@Body() body: { documentIds: string[] }) {
    return this.ragService.compareDocuments(body.documentIds);
  }
}
