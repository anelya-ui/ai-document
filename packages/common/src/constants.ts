/**
 * Типы документов
 */
export enum DocumentType {
  CONTRACT = 'contract',
  INVOICE = 'invoice',
  ACT = 'act',
  WAYBILL = 'waybill',
  LETTER = 'letter',
  PROTOCOL = 'protocol',
  ORDER = 'order',
  REPORT = 'report',
  OTHER = 'other',
}

/**
 * Статусы документов
 */
export enum DocumentStatus {
  DRAFT = 'draft',
  IN_PROGRESS = 'in_progress',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ARCHIVED = 'archived',
}

/**
 * Приоритеты документов
 */
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

/**
 * Роли пользователей
 */
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
  VIEWER = 'viewer',
}

/**
 * Статусы workflow
 */
export enum WorkflowStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

/**
 * Уровни автономности AI агентов
 */
export enum AgentAutonomyLevel {
  LEVEL_1_TASK = 1,
  LEVEL_2_WORKFLOW = 2,
  LEVEL_3_PARTIALLY_AUTONOMOUS = 3,
  LEVEL_4_FULLY_AUTONOMOUS = 4,
}
