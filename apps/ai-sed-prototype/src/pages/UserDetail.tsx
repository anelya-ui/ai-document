import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlined from '@mui/icons-material/ErrorOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import TuneOutlined from '@mui/icons-material/TuneOutlined';
import PeopleOutlined from '@mui/icons-material/PeopleOutlined';
import LockOutlined from '@mui/icons-material/LockOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import TimelineOutlined from '@mui/icons-material/TimelineOutlined';
import IntegrationInstructionsOutlined from '@mui/icons-material/IntegrationInstructionsOutlined';
import ReceiptOutlined from '@mui/icons-material/ReceiptOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import SmsOutlined from '@mui/icons-material/SmsOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import BlockOutlined from '@mui/icons-material/BlockOutlined';
import VpnKeyOutlined from '@mui/icons-material/VpnKeyOutlined';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import DeleteSweepOutlined from '@mui/icons-material/DeleteSweepOutlined';
import PersonRemoveOutlined from '@mui/icons-material/PersonRemoveOutlined';
import StorageOutlined from '@mui/icons-material/StorageOutlined';
import { useUsers } from '../context/UsersContext';

export const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as { from?: string; fromLabel?: string; fromPath?: string } | null;
  const { getUserById } = useUsers();
  const [activeTab, setActiveTab] = useState<'activity' | 'permissions' | 'danger'>('activity');

  // Permissions state
  const [permissions, setPermissions] = useState({
    documents: {
      create: true,
      view: true,
      approve: true,
      delete: false,
    },
    ai: {
      agents: true,
      rag: true,
      analytics: true,
      settings: false,
    },
    management: {
      users: false,
      permissions: false,
      settings: false,
      analytics: false,
    },
    integrations: {
      oneC: true,
      esf: true,
      email: true,
      sms: true,
    },
  });

  const togglePermission = (category: string, permission: string) => {
    setPermissions(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [permission]: !prev[category as keyof typeof prev][permission as any],
      },
    }));
  };

  const toggleAllInCategory = (category: string) => {
    const allEnabled = Object.values(permissions[category as keyof typeof permissions]).every(v => v);
    setPermissions(prev => ({
      ...prev,
      [category]: Object.keys(prev[category as keyof typeof prev]).reduce((acc, key) => ({
        ...acc,
        [key]: !allEnabled,
      }), {}),
    }));
  };

  // Find user by ID from context
  const user = getUserById(Number(id));

  // If user not found, redirect back
  if (!user) {
    navigate('/users');
    return null;
  }

  const activities = [
    {
      id: 1,
      type: 'approved',
      title: 'Утвердил документ',
      description: 'Договор №2024-456 с Газпромнефть Кыргызстан',
      time: '2 часа назад',
    },
    {
      id: 2,
      type: 'created',
      title: 'Создал договор',
      description: 'Договор поставки нефтепродуктов на сумму 2.8М сом',
      time: 'Вчера в 16:30',
    },
    {
      id: 3,
      type: 'approved',
      title: 'Согласовал счет',
      description: 'Счет №892 от Лукойл на сумму 1.5М сом',
      time: '15.12.2024 14:20',
    },
    {
      id: 4,
      type: 'rejected',
      title: 'Отклонил документ',
      description: 'Акт №514 - ошибки в реквизитах',
      time: '14.12.2024 11:15',
    },
    {
      id: 5,
      type: 'login',
      title: 'Вход в систему',
      description: 'IP: 192.168.1.45',
      time: '14.12.2024 09:00',
    },
  ];

  const breadcrumbs = [
    { label: locationState?.fromLabel || 'Пользователи', href: locationState?.fromPath || '/users' },
    { label: user.name }
  ];

  return (
    <Layout
      title={user.name}
      breadcrumbs={breadcrumbs}
      showBackButton
    >

      <div className="max-w-4xl mx-auto">
        {/* Main Container */}
        <Card className="p-6">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col items-center mb-6">
            <div className={`w-24 h-24 rounded-2xl ${user.avatarColor} flex items-center justify-center text-white font-bold text-3xl mb-3`}>
              {user.initials}
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">{user.name}</h2>
            <p className="text-sm text-slate-600 mb-2">{user.position}</p>
            <Badge variant={user.isOnline ? 'success' : 'default'}>
              {user.status}
            </Badge>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-6 text-sm">
            {/* Left Column */}
            <div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">EMAIL</p>
                <p className="text-slate-900">{user.email}</p>
              </div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">ОТДЕЛ</p>
                <p className="text-slate-900">{user.department}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">ДАТА СОЗДАНИЯ</p>
                <p className="text-slate-900">{user.dateCreated}</p>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">ТЕЛЕФОН</p>
                <p className="text-slate-900">{user.phone}</p>
              </div>
              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">РОЛЬ</p>
                <p className="text-slate-900">{user.role}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">ПОСЛЕДНИЙ ВХОД</p>
                <p className="text-slate-900">{user.lastSeen}</p>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 border border-slate-200 rounded-lg">
              <p className="text-3xl font-bold text-blue-600 mb-1">{user.metrics.created}</p>
              <p className="text-xs text-slate-600">Создано документов</p>
            </div>
            <div className="text-center p-4 border border-slate-200 rounded-lg">
              <p className="text-3xl font-bold text-teal-600 mb-1">{user.metrics.approved}</p>
              <p className="text-xs text-slate-600">Согласовано</p>
            </div>
            <div className="text-center p-4 border border-slate-200 rounded-lg">
              <p className="text-3xl font-bold text-red-600 mb-1">{user.metrics.overdue}</p>
              <p className="text-xs text-slate-600">Просрочки</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center space-x-2 mb-6">
          <button
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'activity'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
            onClick={() => setActiveTab('activity')}
          >
            <span className="text-lg">●</span>
            <span>Активность</span>
          </button>
          <button
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'permissions'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
            onClick={() => setActiveTab('permissions')}
          >
            <LockOutlined sx={{ fontSize: 18 }} />
            <span>Права доступа</span>
          </button>
          <button
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'danger'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
            onClick={() => setActiveTab('danger')}
          >
            <ErrorOutlined sx={{ fontSize: 18 }} />
            <span>Опасная зона</span>
          </button>
        </div>

          {/* Activity Feed */}
          {activeTab === 'activity' && (
            <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.id} className="flex items-start">
                {/* Timeline line */}
                <div className="relative flex flex-col items-center mr-4">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  {index < activities.length - 1 && (
                    <div className="w-0.5 h-full bg-blue-200 absolute top-2"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-6 border-b border-slate-200 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 mb-1">
                        {activity.title}
                      </h4>
                      <p className="text-sm text-slate-600">{activity.description}</p>
                    </div>
                    <span className="text-xs text-slate-500 ml-4 flex-shrink-0">
                      {activity.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            </div>
          )}

          {/* Permissions Tab */}
          {activeTab === 'permissions' && (
            <div className="space-y-6">
              {/* Documents Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <DescriptionOutlined className="text-white" sx={{ fontSize: 18 }} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Документы</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Включить все</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={Object.values(permissions.documents).every(v => v)}
                        onChange={() => toggleAllInCategory('documents')}
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                {/* Create Documents */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <EditOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Создание документов</p>
                      <p className="text-xs text-slate-500">Создавать новые документы</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.documents.create}
                      onChange={() => togglePermission('documents', 'create')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* View Documents */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <VisibilityOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Просмотр документов</p>
                      <p className="text-xs text-slate-500">Просматривать все документы</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.documents.view}
                      onChange={() => togglePermission('documents', 'view')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* Approve Documents */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Согласование документов</p>
                      <p className="text-xs text-slate-500">Согласовывать и утверждать</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.documents.approve}
                      onChange={() => togglePermission('documents', 'approve')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* Delete Documents */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <DeleteOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Удаление документов</p>
                      <p className="text-xs text-slate-500">Удалять документы</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.documents.delete}
                      onChange={() => togglePermission('documents', 'delete')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>
              </div>

              {/* AI System Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <SmartToyOutlined className="text-white" sx={{ fontSize: 18 }} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">AI Система</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Включить все</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={Object.values(permissions.ai).every(v => v)}
                        onChange={() => toggleAllInCategory('ai')}
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                {/* AI Agents */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <SmartToyOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Доступ к AI Агентам</p>
                      <p className="text-xs text-slate-500">Использовать AI агентов</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.ai.agents}
                      onChange={() => togglePermission('ai', 'agents')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* RAG Chat */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <ChatOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">RAG Чат-бот</p>
                      <p className="text-xs text-slate-500">Общаться с RAG ботом</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.ai.rag}
                      onChange={() => togglePermission('ai', 'rag')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* AI Analytics */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <BarChartOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">AI Аналитика</p>
                      <p className="text-xs text-slate-500">Просмотр AI аналитики</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.ai.analytics}
                      onChange={() => togglePermission('ai', 'analytics')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* AI Settings */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <TuneOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Настройка AI</p>
                      <p className="text-xs text-slate-500">Настраивать AI параметры</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.ai.settings}
                      onChange={() => togglePermission('ai', 'settings')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>
              </div>

              {/* Management Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <SettingsOutlined className="text-white" sx={{ fontSize: 18 }} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Управление</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Включить все</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={Object.values(permissions.management).every(v => v)}
                        onChange={() => toggleAllInCategory('management')}
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                {/* User Management */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <PeopleOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Управление пользователями</p>
                      <p className="text-xs text-slate-500">Добавлять и редактировать</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.management.users}
                      onChange={() => togglePermission('management', 'users')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* Permissions Management */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <LockOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Управление правами</p>
                      <p className="text-xs text-slate-500">Назначать права доступа</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.management.permissions}
                      onChange={() => togglePermission('management', 'permissions')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* System Settings */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <SettingsOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Системные настройки</p>
                      <p className="text-xs text-slate-500">Изменять настройки системы</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.management.settings}
                      onChange={() => togglePermission('management', 'settings')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* Administrative Analytics */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <TimelineOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">Административная аналитика</p>
                      <p className="text-xs text-slate-500">Просмотр всей статистики</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.management.analytics}
                      onChange={() => togglePermission('management', 'analytics')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>
              </div>

              {/* Integrations Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <IntegrationInstructionsOutlined className="text-white" sx={{ fontSize: 18 }} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Интеграции</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Включить все</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={Object.values(permissions.integrations).every(v => v)}
                        onChange={() => toggleAllInCategory('integrations')}
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                {/* 1C Integration */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <IntegrationInstructionsOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Интеграция 1С</p>
                      <p className="text-xs text-slate-500">Работа с 1С</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.integrations.oneC}
                      onChange={() => togglePermission('integrations', 'oneC')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* ESF / ETTN */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <ReceiptOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">ЭСФ / ЭТТН</p>
                      <p className="text-xs text-slate-500">Работа с электронными накладными</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.integrations.esf}
                      onChange={() => togglePermission('integrations', 'esf')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* Email Integration */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <EmailOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Email интеграция</p>
                      <p className="text-xs text-slate-500">Отправка email уведомлений</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.integrations.email}
                      onChange={() => togglePermission('integrations', 'email')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                {/* SMS Notifications */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <SmsOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">SMS уведомления</p>
                      <p className="text-xs text-slate-500">Получать SMS оповещения</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={permissions.integrations.sms}
                      onChange={() => togglePermission('integrations', 'sms')}
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>
              </div>
            </div>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && (
            <div className="space-y-6">
              {/* Warning Banner */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <WarningAmberOutlined className="text-red-600" sx={{ fontSize: 24 }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-red-800 mb-1">Внимание! Опасная зона</h3>
                    <p className="text-sm text-red-700">
                      Действия в этом разделе могут необратимо изменить данные пользователя или удалить учетную запись.
                      Будьте внимательны и убедитесь, что понимаете последствия каждого действия.
                    </p>
                  </div>
                </div>
              </div>

              {/* Access Management Section */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
                    <LockOutlined className="text-white" sx={{ fontSize: 18 }} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Управление доступом</h3>
                </div>

                <div className="space-y-4">
                  {/* Block User */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">Временная блокировка пользователя</h4>
                        <p className="text-sm text-slate-600">
                          Заблокировать доступ пользователя к системе на определенный период времени.
                          Пользователь не сможет войти в систему, но его данные и документы останутся сохранены.
                        </p>
                      </div>
                      <Button variant="outline" className="flex-shrink-0 ml-4">
                        <BlockOutlined sx={{ fontSize: 16 }} className="mr-2" />
                        Заблокировать
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-slate-400 mr-2" />
                        Документы пользователя сохраняются
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-slate-400 mr-2" />
                        Можно разблокировать в любой момент
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-slate-400 mr-2" />
                        Email уведомление будет отправлено
                      </div>
                    </div>
                  </div>

                  {/* Reset Password */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">Сброс пароля пользователя</h4>
                        <p className="text-sm text-slate-600">
                          Принудительно сбросить пароль пользователя и отправить временный пароль на email.
                          Пользователь будет вынужден сменить пароль при следующем входе.
                        </p>
                      </div>
                      <Button variant="outline" className="flex-shrink-0 ml-4">
                        <VpnKeyOutlined sx={{ fontSize: 16 }} className="mr-2" />
                        Сбросить пароль
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-slate-400 mr-2" />
                        Все активные сессии будут завершены
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-slate-400 mr-2" />
                        Временный пароль будет отправлен на email
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Management Section */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
                    <StorageOutlined className="text-white" sx={{ fontSize: 18 }} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Управление данными</h3>
                </div>

                <div className="space-y-4">
                  {/* Export Data */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">Экспорт всех данных пользователя</h4>
                        <p className="text-sm text-slate-600">
                          Скачать архив со всеми данными пользователя включая документы, комментарии,
                          историю активности и персональную информацию в формате JSON.
                        </p>
                      </div>
                      <Button variant="outline" className="flex-shrink-0 ml-4">
                        <DownloadOutlined sx={{ fontSize: 16 }} className="mr-2" />
                        Экспорт
                      </Button>
                    </div>
                  </div>

                  {/* Clear History */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">Очистка истории активности</h4>
                        <p className="text-sm text-slate-600">
                          Удалить всю историю действий пользователя в системе. Это действие не повлияет на документы,
                          но история активности будет безвозвратно удалена.
                        </p>
                      </div>
                      <Button variant="outline" className="flex-shrink-0 ml-4">
                        <DeleteSweepOutlined sx={{ fontSize: 16 }} className="mr-2" />
                        Очистить
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Critical Action Section */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                    <ErrorOutlined className="text-white" sx={{ fontSize: 18 }} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Критическое действие</h3>
                </div>

                <div className="border-2 border-red-200 bg-red-50 rounded-lg p-4">
                  <h4 className="text-sm font-bold text-red-900 mb-2">Удаление учетной записи</h4>
                  <p className="text-sm text-red-800 mb-4">
                    Полное и безвозвратное удаление пользователя из системы. Все данные пользователя,
                    включая документы, комментарии и историю активности будут удалены.
                    Это действие невозможно отменить!
                  </p>
                  <div className="space-y-1 mb-4">
                    <div className="flex items-center text-sm text-red-700">
                      <ErrorOutlined sx={{ fontSize: 16 }} className="text-red-500 mr-2" />
                      Все документы пользователя будут удалены
                    </div>
                    <div className="flex items-center text-sm text-red-700">
                      <ErrorOutlined sx={{ fontSize: 16 }} className="text-red-500 mr-2" />
                      История активности будет удалена
                    </div>
                    <div className="flex items-center text-sm text-red-700">
                      <ErrorOutlined sx={{ fontSize: 16 }} className="text-red-500 mr-2" />
                      Действие невозможно отменить
                    </div>
                  </div>
                  <Button variant="danger">
                    <PersonRemoveOutlined sx={{ fontSize: 16 }} className="mr-2" />
                    Удалить пользователя навсегда
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6">
          <Button variant="outline" onClick={() => navigate('/users')}>
            Назад
          </Button>
          <Button variant="primary" onClick={() => navigate(`/users/${id}/edit`, { state: { from: 'user-detail', fromLabel: user.name, fromPath: `/users/${id}` } })}>
            Редактировать
          </Button>
        </div>
      </div>
    </Layout>
  );
};
