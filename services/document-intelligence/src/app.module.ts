import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClassificationModule } from './modules/classification/classification.module';
import { OcrModule } from './modules/ocr/ocr.module';
import { ExtractionModule } from './modules/extraction/extraction.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ClassificationModule,
    OcrModule,
    ExtractionModule,
  ],
})
export class AppModule {}
