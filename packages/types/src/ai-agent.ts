import { AgentAutonomyLevel } from '@ai-sed/common';

export interface AIAgent {
  id: string;
  name: string;
  type: AgentType;
  autonomyLevel: AgentAutonomyLevel;
  status: 'active' | 'inactive' | 'error';
  capabilities: string[];
  metadata: Record<string, any>;
}

export enum AgentType {
  DOCUMENT_INTELLIGENCE = 'document_intelligence',
  WORKFLOW_ORCHESTRATOR = 'workflow_orchestrator',
  RAG_KNOWLEDGE = 'rag_knowledge',
  COMPLIANCE_AUDIT = 'compliance_audit',
  PREDICTIVE_ANALYTICS = 'predictive_analytics',
  INTEGRATION = 'integration',
}

export interface RAGQuery {
  query: string;
  filters?: Record<string, any>;
  topK?: number;
}

export interface RAGResponse {
  answer: string;
  sources: DocumentSource[];
  confidence: number;
  tokens?: {
    prompt: number;
    completion: number;
    total: number;
  };
}

export interface DocumentSource {
  documentId: string;
  title: string;
  excerpt: string;
  score: number;
  metadata?: Record<string, any>;
}

export interface ClassificationRequest {
  content: string;
  metadata?: Record<string, any>;
}

export interface ClassificationResponse {
  documentType: string;
  confidence: number;
  category: string;
  priority: string;
  metadata: Record<string, any>;
}

export interface PredictionRequest {
  documentId: string;
  workflowId: string;
  historicalData?: any[];
}

export interface PredictionResponse {
  estimatedDuration: number; // в часах
  bottlenecks: Bottleneck[];
  recommendations: string[];
  confidence: number;
}

export interface Bottleneck {
  stepName: string;
  assignedTo: string;
  estimatedDelay: number;
  reason: string;
  suggestions: string[];
}
