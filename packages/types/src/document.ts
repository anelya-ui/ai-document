import { DocumentType, DocumentStatus, Priority } from '@ai-sed/common';

export interface Document {
  id: string;
  title: string;
  type: DocumentType;
  status: DocumentStatus;
  priority: Priority;
  content?: string;
  filePath?: string;
  fileSize?: number;
  mimeType?: string;
  metadata: DocumentMetadata;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface DocumentMetadata {
  inn?: string;
  contractor?: string;
  amount?: number;
  currency?: string;
  date?: Date;
  number?: string;
  tags?: string[];
  customFields?: Record<string, any>;
}

export interface DocumentClassification {
  documentId: string;
  type: DocumentType;
  confidence: number;
  categories: string[];
  language: string;
  pageCount: number;
}

export interface DocumentOCR {
  documentId: string;
  text: string;
  confidence: number;
  language: string;
  pages: OCRPage[];
}

export interface OCRPage {
  pageNumber: number;
  text: string;
  confidence: number;
  blocks?: TextBlock[];
}

export interface TextBlock {
  text: string;
  confidence: number;
  boundingBox: BoundingBox;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}
