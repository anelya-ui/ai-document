import type { Task } from '../types';

export const tasks: Task[] = [
  {
    id: 1,
    title: 'Согласовать договор поставки нефтепродуктов',
    priority: 'high',
    deadline: '16.12.2024',
    document: '№2024-456',
    documentId: '2024-456',
  },
  {
    id: 2,
    title: 'Проверить акт выполненных работ',
    priority: 'medium',
    deadline: 'Сегодня',
    document: '№2024-432',
    documentId: '2024-432',
  },
  {
    id: 3,
    title: 'Утвердить счёт на оплату',
    priority: 'high',
    deadline: 'Сегодня',
    document: '№789',
    documentId: '789',
  },
  {
    id: 4,
    title: 'Просмотреть договор аренды',
    priority: 'medium',
    deadline: '17.12.2024',
    document: '№2024-401',
    documentId: '2024-401',
  },
  {
    id: 5,
    title: 'Подписать соглашение о конфиденциальности',
    priority: 'low',
    deadline: '18.12.2024',
  },
  {
    id: 6,
    title: 'Завершить согласование технического задания',
    priority: 'high',
    deadline: 'Срочно',
  },
  {
    id: 7,
    title: 'Проверить реквизиты контрагента',
    priority: 'medium',
    deadline: '19.12.2024',
  },
  {
    id: 8,
    title: 'Утвердить план закупок на январь',
    priority: 'medium',
    deadline: '20.12.2024',
  },
];
