import type { Agent } from '../types';

export const agents: Agent[] = [
  {
    id: 1,
    name: 'Обработка документов',
    icon: 'FileText',
    color: '#3B82F6',
    metrics: {
      'точность': '95.8% точность',
      'обработано': '1,247 обработано',
    },
    status: 'active',
  },
  {
    id: 2,
    name: 'Умный поиск',
    icon: 'MessageSquare',
    color: '#8B5CF6',
    metrics: {
      'ответ': '2.1с ответ',
      'запросов': '342 запросов',
    },
    status: 'active',
  },
  {
    id: 3,
    name: 'Маршрутизация',
    icon: 'GitBranch',
    color: '#06B6D4',
    metrics: {
      'активных': '24 активных',
      'завершено': '156 завершено',
    },
    status: 'active',
  },
  {
    id: 4,
    name: 'Контроль и аудит',
    icon: 'Shield',
    color: '#22C55E',
    metrics: {
      'проверка': '100% проверка',
      'нарушений': '0 нарушений',
    },
    status: 'active',
  },
  {
    id: 5,
    name: 'Аналитика и прогноз',
    icon: 'BarChart3',
    color: '#F59E0B',
    metrics: {
      'точность': '89% точность',
      'прогнозов': '45 прогнозов',
    },
    status: 'active',
  },
  {
    id: 6,
    name: 'Интеграции',
    icon: 'Layers',
    color: '#10B981',
    metrics: {
      'uptime': '99.7% uptime',
      'синхр.': '2.3к синхр.',
    },
    status: 'active',
  },
];
