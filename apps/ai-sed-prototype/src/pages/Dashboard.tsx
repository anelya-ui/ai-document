import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { MetricCard } from '../components/features/MetricCard';
import { AgentCard } from '../components/features/AgentCard';
import { TaskList } from '../components/features/TaskList';
import { ActivityFeed } from '../components/features/ActivityFeed';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import ChatBubbleOutlineOutlined from '@mui/icons-material/ChatBubbleOutlineOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import FlashOnOutlined from '@mui/icons-material/FlashOnOutlined';
import { agents } from '../data/agents';
import { tasks } from '../data/tasks';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#0066CC] to-[#3182CE] rounded-xl p-8 text-white mb-6 shadow-sm">
        <h1 className="text-3xl font-bold mb-2">AI-СЭД Партнер Нефть</h1>
        <p className="text-blue-100 mb-5">
          Интеллектуальная система документооборота с 6 AI-агентами для автоматизации бизнес-процессов
        </p>

        <div className="flex space-x-3">
          <button
            onClick={() => navigate('/documents')}
            className="flex items-center px-4 py-2 rounded-lg border border-white/40 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
          >
            <AddOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Создать документ
          </button>
          <button
            onClick={() => navigate('/rag')}
            className="flex items-center px-4 py-2 rounded-lg border border-white/40 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
          >
            <ChatBubbleOutlineOutlined sx={{ fontSize: 18 }} className="mr-2" />
            AI Поиск
          </button>
          <button
            onClick={() => navigate('/analytics')}
            className="flex items-center px-4 py-2 rounded-lg border border-white/40 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
          >
            <BarChartOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Аналитика
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <MetricCard
          title="Всего документов"
          value="1,247"
          change="+12.5% за месяц"
          trend="up"
          icon={<DescriptionOutlined sx={{ fontSize: 24 }} />}
          iconColor="#3B82F6"
          iconBgColor="#DBEAFE"
        />
        <MetricCard
          title="На согласовании"
          value="24"
          change="-8.3% за неделю"
          trend="down"
          icon={<AccessTimeOutlined sx={{ fontSize: 24 }} />}
          iconColor="#F59E0B"
          iconBgColor="#FEF3C7"
        />
        <MetricCard
          title="Точность AI"
          value="95.8%"
          change="+2.1% за месяц"
          trend="up"
          icon={<CheckCircleOutlined sx={{ fontSize: 24 }} />}
          iconColor="#22C55E"
          iconBgColor="#DCFCE7"
        />
        <MetricCard
          title="Ср. время обработки"
          value="2.3с"
          change="-15% улучшение"
          trend="up"
          icon={<FlashOnOutlined sx={{ fontSize: 24 }} />}
          iconColor="#8B5CF6"
          iconBgColor="#F3E8FF"
        />
      </div>

      {/* AI Agents, Activity Feed and Tasks */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column: AI Agents + Activity Feed */}
        <div className="col-span-2 flex flex-col gap-6">
          {/* AI Agents */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">AI Агенты (6)</h2>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <ActivityFeed />
        </div>

        {/* Right Column: Tasks */}
        <div className="col-span-1">
          <TaskList tasks={tasks} fixedHeight={true} />
        </div>
      </div>
    </Layout>
  );
};
