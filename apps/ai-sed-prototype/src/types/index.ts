export interface User {
  id: number;
  name: string;
  initials: string;
  position: string;
  email: string;
  phone: string;
  lastSeen: string;
  department: string;
  role: string;
  roleColor: string;
  status: string;
  statusColor: string;
  avatarColor: string;
  isOnline: boolean;
  dateCreated: string;
  metrics: {
    created: number;
    approved: number;
    overdue: number;
  };
}

export interface Document {
  id: string;
  type: string;
  number: string;
  title: string;
  counterparty: string;
  amount: number;
  currency: string;
  date: string;
  status: 'На согласовании' | 'Согласовано' | 'Просрочено' | 'Черновик' | 'Отклонено';
  progress?: string;
  assignee: {
    name: string;
    initials: string;
  };
}

export interface Agent {
  id: number;
  name: string;
  icon: string;
  color: string;
  metrics: {
    [key: string]: string | number;
  };
  status: 'active' | 'inactive' | 'error';
}

export interface Task {
  id: number;
  title: string;
  priority: 'high' | 'medium' | 'low';
  deadline?: string;
  document?: string;
  documentId?: string;
}

export interface Activity {
  id: number;
  type: 'approved' | 'processed' | 'deadline' | 'sync';
  message: string;
  time: string;
  icon: string;
}

export interface Metric {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  subtitle?: string;
}
