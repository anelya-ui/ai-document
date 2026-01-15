import { WorkflowStatus } from '@ai-sed/common';

export interface Workflow {
  id: string;
  documentId: string;
  name: string;
  status: WorkflowStatus;
  currentStep: number;
  steps: WorkflowStep[];
  startedAt: Date;
  completedAt?: Date;
  createdBy: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  name: string;
  assignedTo: string[];
  status: WorkflowStatus;
  dueDate?: Date;
  completedAt?: Date;
  completedBy?: string;
  comment?: string;
  decision?: 'approve' | 'reject';
}

export interface WorkflowTask {
  id: string;
  workflowId: string;
  documentId: string;
  stepId: string;
  title: string;
  description?: string;
  assignedTo: string;
  status: WorkflowStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkflowRoute {
  id: string;
  name: string;
  description?: string;
  documentTypes: string[];
  conditions?: RouteCondition[];
  steps: RouteStepTemplate[];
  active: boolean;
}

export interface RouteCondition {
  field: string;
  operator: 'equals' | 'greater_than' | 'less_than' | 'contains';
  value: any;
}

export interface RouteStepTemplate {
  name: string;
  assignedToRole: string;
  parallel: boolean;
  slaHours?: number;
  escalationRules?: EscalationRule[];
}

export interface EscalationRule {
  triggerAfterHours: number;
  escalateTo: string;
  notifyUsers: string[];
}
