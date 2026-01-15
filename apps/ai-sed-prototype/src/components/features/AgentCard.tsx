import React from 'react';
import { useNavigate } from 'react-router-dom';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import { Card } from '../ui/Card';
import type { Agent } from '../../types';

interface AgentCardProps {
  agent: Agent;
}

const iconMap: Record<string, React.ReactNode> = {
  FileText: <DescriptionOutlined sx={{ fontSize: 24 }} />,
  MessageSquare: <ChatOutlined sx={{ fontSize: 24 }} />,
  GitBranch: <AccountTreeOutlined sx={{ fontSize: 24 }} />,
  Shield: <ShieldOutlined sx={{ fontSize: 24 }} />,
  BarChart3: <BarChartOutlined sx={{ fontSize: 24 }} />,
  Layers: <LayersOutlined sx={{ fontSize: 24 }} />,
};

// Color mapping for agent icons
const colorMap: Record<string, { icon: string; bg: string }> = {
  FileText: { icon: '#64748B', bg: '#F1F5F9' },
  MessageSquare: { icon: '#3B82F6', bg: '#DBEAFE' },
  GitBranch: { icon: '#14B8A6', bg: '#CCFBF1' },
  Shield: { icon: '#22C55E', bg: '#DCFCE7' },
  BarChart3: { icon: '#3B82F6', bg: '#DBEAFE' },
  Layers: { icon: '#10B981', bg: '#D1FAE5' },
};

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const navigate = useNavigate();
  const Icon = iconMap[agent.icon] || <SmartToyOutlined sx={{ fontSize: 24 }} />;
  const colors = colorMap[agent.icon] || { icon: '#3B82F6', bg: '#DBEAFE' };

  return (
    <div
      className="p-4 border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
      onClick={() => navigate(`/ai-agents/${agent.id}`, { state: { from: 'dashboard', fromLabel: 'Дашборд', fromPath: '/' } })}
    >
      <div className="flex items-start space-x-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: colors.bg, color: colors.icon }}
        >
          {Icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-900 text-sm">{agent.name}</h3>
            <div className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
          </div>
          <div className="space-y-0.5">
            {Object.entries(agent.metrics).map(([key, value], index) => (
              <div key={key}>
                {index === 0 ? (
                  <div className="text-sm text-primary-light font-semibold">{value}</div>
                ) : (
                  <div className="text-xs text-slate-500">{value}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
