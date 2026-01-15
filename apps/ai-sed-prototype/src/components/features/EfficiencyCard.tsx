import React from 'react';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import CheckOutlined from '@mui/icons-material/CheckOutlined';

interface EfficiencyMetric {
  value: string | number;
  label: string;
  color?: 'blue' | 'red' | 'green';
  subLabel?: string;
  showCheck?: boolean;
}

interface EfficiencyCardProps {
  metrics?: EfficiencyMetric[];
}

const defaultMetrics: EfficiencyMetric[] = [
  { value: '12', label: 'Обработано задач', color: 'blue', showCheck: true },
  { value: '4.2', label: 'Среднее время (часов)', color: 'blue' },
  { value: '1', label: 'Просрочено', color: 'red' },
  { value: '85%', label: 'Согласований', color: 'blue' },
  { value: '↑ 15%', label: 'Тренд', color: 'blue', subLabel: 'Улучшение' },
];

export const EfficiencyCard: React.FC<EfficiencyCardProps> = ({ metrics = defaultMetrics }) => {
  const getValueColor = (color?: string) => {
    switch (color) {
      case 'red':
        return '#DC2626';
      case 'green':
        return '#059669';
      default:
        return '#0066CC';
    }
  };

  return (
    <div
      className="w-full px-6 py-4 rounded-xl border border-[#0066CC] flex items-center gap-8"
      style={{
        background: 'linear-gradient(135deg, rgba(0, 102, 204, 0.03) 0%, rgba(49, 130, 206, 0.03) 100%)',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <BarChartOutlined sx={{ fontSize: 18, color: '#0066CC' }} />
        <span
          style={{
            color: '#0066CC',
            fontSize: 15,
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700
          }}
        >
          Моя эффективность за неделю
        </span>
      </div>

      {/* Metrics */}
      <div className="flex justify-between items-center flex-1">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              style={{
                color: getValueColor(metric.color),
                fontSize: 26,
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 800
              }}
            >
              {metric.value}
            </div>
            <div className="flex flex-col">
              <div
                style={{
                  color: '#475569',
                  fontSize: 12,
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600
                }}
              >
                {metric.label}
              </div>
              {metric.showCheck && (
                <CheckOutlined sx={{ fontSize: 14, color: '#059669' }} />
              )}
              {metric.subLabel && (
                <div
                  style={{
                    color: '#475569',
                    fontSize: 12,
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 600
                  }}
                >
                  {metric.subLabel}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
