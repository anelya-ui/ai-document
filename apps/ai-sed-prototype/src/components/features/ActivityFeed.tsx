import React from 'react';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import SyncOutlined from '@mui/icons-material/SyncOutlined';
import { Card } from '../ui/Card';

interface Activity {
  id: number;
  type: 'approved' | 'processed' | 'deadline' | 'sync';
  title: string;
  description: string;
  time: string;
}

const activities: Activity[] = [
  {
    id: 1,
    type: 'approved',
    title: 'Договор согласован',
    description: 'Договор поставки №2024-456 успешно согласован всеми сторонами',
    time: '5 минут назад',
  },
  {
    id: 2,
    type: 'processed',
    title: 'Новый документ обработан',
    description: 'AI классифицировал счёт №789 как "Счёт на оплату"',
    time: '12 минут назад',
  },
  {
    id: 3,
    type: 'deadline',
    title: 'Приближается дедлайн',
    description: 'Договор №2024-456 требует согласования до 16.12',
    time: '25 минут назад',
  },
  {
    id: 4,
    type: 'sync',
    title: 'Синхронизация с 1С',
    description: 'Успешно синхронизировано 47 записей',
    time: '1 час назад',
  },
];

export const ActivityFeed: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'approved':
        return <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-white" />;
      case 'processed':
        return <SmartToyOutlined sx={{ fontSize: 20 }} className="text-white" />;
      case 'deadline':
        return <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-white" />;
      case 'sync':
        return <SyncOutlined sx={{ fontSize: 20 }} className="text-white" />;
      default:
        return null;
    }
  };

  const getIconBgColor = (type: string) => {
    switch (type) {
      case 'approved':
        return 'bg-green-500';
      case 'processed':
        return 'bg-blue-500';
      case 'deadline':
        return 'bg-orange-500';
      case 'sync':
        return 'bg-cyan-500';
      default:
        return 'bg-slate-500';
    }
  };

  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Последняя активность</h3>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`p-2 rounded-full ${getIconBgColor(activity.type)} flex-shrink-0`}>
              {getIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900">{activity.title}</p>
              <p className="text-xs text-slate-600 mt-1">{activity.description}</p>
              <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
