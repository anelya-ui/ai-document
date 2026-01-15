import React from 'react';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlined from '@mui/icons-material/TrendingDownOutlined';
import { Card } from '../ui/Card';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  subtitle?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  iconBgColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  trend,
  subtitle,
  icon,
  iconColor = '#3B82F6',
  iconBgColor,
}) => {
  return (
    <Card className="hover:border-blue-300 hover:shadow-md transition-all">
      <div className="flex items-start space-x-4">
        {icon && (
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: iconBgColor || `${iconColor}15` }}
          >
            <div style={{ color: iconColor }}>{icon}</div>
          </div>
        )}
        <div className="flex-1">
          <p className="text-sm text-slate-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-slate-900">{value}</p>
          {(change || subtitle) && (
            <div className="flex items-center mt-2">
              {change && trend && (
                <div
                  className={`flex items-center text-sm font-medium ${
                    trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {trend === 'up' ? (
                    <TrendingUpOutlined sx={{ fontSize: 16 }} className="mr-1" />
                  ) : (
                    <TrendingDownOutlined sx={{ fontSize: 16 }} className="mr-1" />
                  )}
                  {change}
                </div>
              )}
              {subtitle && !change && <p className="text-sm text-slate-500">{subtitle}</p>}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
