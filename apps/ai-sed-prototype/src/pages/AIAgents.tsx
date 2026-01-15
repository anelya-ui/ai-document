import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Toast } from '../components/ui/Toast';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import TimelineOutlined from '@mui/icons-material/TimelineOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import SpeedOutlined from '@mui/icons-material/SpeedOutlined';
import { agents } from '../data/agents';
import type { Agent } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  FileText: <DescriptionOutlined sx={{ fontSize: 24 }} />,
  MessageSquare: <ChatOutlined sx={{ fontSize: 24 }} />,
  GitBranch: <AccountTreeOutlined sx={{ fontSize: 24 }} />,
  Shield: <ShieldOutlined sx={{ fontSize: 24 }} />,
  BarChart3: <BarChartOutlined sx={{ fontSize: 24 }} />,
  Layers: <LayersOutlined sx={{ fontSize: 24 }} />,
};

export const AIAgents: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'inactive'>('all');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Filter agents
  const filteredAgents = agents.filter(agent => {
    const matchesSearch = searchQuery
      ? agent.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesTab = activeTab === 'all'
      ? true
      : activeTab === 'active'
      ? agent.status === 'active'
      : agent.status !== 'active';

    return matchesSearch && matchesTab;
  });

  // Calculate overall metrics
  const totalAgents = agents.length;
  const activeAgents = agents.filter(a => a.status === 'active').length;
  const avgUptime = '99.2%';
  const totalOperations = '3,847';

  return (
    <Layout
      title="AI Агенты"
      subtitle="Управление и мониторинг AI-агентов системы документооборота"
    >

      {/* Overall Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600 uppercase mb-1">Всего агентов</p>
              <p className="text-2xl font-bold text-slate-900">{totalAgents}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <CheckCircleOutlined sx={{ fontSize: 24 }} className="text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600 uppercase mb-1">Активных</p>
              <p className="text-2xl font-bold text-green-600">{activeAgents}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUpOutlined sx={{ fontSize: 24 }} className="text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600 uppercase mb-1">Средний Uptime</p>
              <p className="text-2xl font-bold text-slate-900">{avgUptime}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <SpeedOutlined sx={{ fontSize: 24 }} className="text-purple-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600 uppercase mb-1">Операций сегодня</p>
              <p className="text-2xl font-bold text-slate-900">{totalOperations}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <TimelineOutlined sx={{ fontSize: 24 }} className="text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs and Search */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Button
            variant={activeTab === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('all')}
          >
            Все ({totalAgents})
          </Button>
          <Button
            variant={activeTab === 'active' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('active')}
          >
            Активные ({activeAgents})
          </Button>
          <Button
            variant={activeTab === 'inactive' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('inactive')}
          >
            Неактивные ({totalAgents - activeAgents})
          </Button>
        </div>

        <div className="w-80">
          <Input
            type="search"
            placeholder="Поиск агентов..."
            icon={<SearchOutlined sx={{ fontSize: 18 }} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Agents Grid */}
      {filteredAgents.length > 0 ? (
        <div className="grid grid-cols-2 gap-6">
          {filteredAgents.map((agent) => {
            const Icon = iconMap[agent.icon];
            return (
              <Card
                key={agent.id}
                className="hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
                    style={{ background: 'linear-gradient(135deg, #4A8FDB 0%, #3366BB 100%)' }}
                  >
                    {Icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-slate-900">{agent.name}</h3>
                      <Badge variant={agent.status === 'active' ? 'success' : 'error'}>
                        {agent.status === 'active' ? 'Активен' : 'Остановлен'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(agent.metrics).map(([key, value]) => (
                        <div key={key} className="bg-slate-50 rounded-lg p-2">
                          <p className="text-xs text-slate-600 mb-0.5">{key}</p>
                          <p className="text-sm font-semibold text-slate-900">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-slate-200">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => navigate(`/ai-agents/${agent.id}`, { state: { from: 'agents', fromLabel: 'AI Агенты', fromPath: '/agents' } })}
                  >
                    Просмотреть
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-500 mb-2">Агенты не найдены</p>
          <p className="text-sm text-slate-400">Попробуйте изменить фильтры или поисковый запрос</p>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </Layout>
  );
};
