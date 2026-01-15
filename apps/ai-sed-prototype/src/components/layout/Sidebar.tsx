import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import DashboardOutlined from '@mui/icons-material/DashboardOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import CheckBoxOutlined from '@mui/icons-material/CheckBoxOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import PeopleOutlined from '@mui/icons-material/PeopleOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import ManageAccountsOutlined from '@mui/icons-material/ManageAccountsOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import LockOutlined from '@mui/icons-material/LockOutlined';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import SecurityOutlined from '@mui/icons-material/SecurityOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import { Avatar } from '../ui/Avatar';
import { currentUser } from '../../data/users';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string | number;
}

const menuSections = [
  {
    title: 'ГЛАВНОЕ',
    items: [
      { id: 'dashboard', label: 'Дашборд', icon: <DashboardOutlined sx={{ fontSize: 20 }} />, path: '/' },
      { id: 'documents', label: 'Документы', icon: <DescriptionOutlined sx={{ fontSize: 20 }} />, path: '/documents', badge: 24 },
      { id: 'tasks', label: 'Мои задачи', icon: <CheckBoxOutlined sx={{ fontSize: 20 }} />, path: '/tasks', badge: 8 },
    ] as MenuItem[],
  },
  {
    title: 'AI СИСТЕМА',
    items: [
      { id: 'agents', label: 'AI Агенты', icon: <SmartToyOutlined sx={{ fontSize: 20 }} />, path: '/agents', badge: 6 },
      { id: 'rag', label: 'RAG Чат-бот', icon: <ChatOutlined sx={{ fontSize: 20 }} />, path: '/rag' },
      { id: 'analytics', label: 'Аналитика', icon: <BarChartOutlined sx={{ fontSize: 20 }} />, path: '/analytics' },
    ] as MenuItem[],
  },
  {
    title: 'УПРАВЛЕНИЕ',
    items: [
      { id: 'users', label: 'Пользователи', icon: <PeopleOutlined sx={{ fontSize: 20 }} />, path: '/users' },
      { id: 'settings', label: 'Настройки', icon: <SettingsOutlined sx={{ fontSize: 20 }} />, path: '/settings' },
    ] as MenuItem[],
  },
];

interface SidebarProps {
  collapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isAccountSettingsOpen, setIsAccountSettingsOpen] = useState(false);
  const [accountSettingsTab, setAccountSettingsTab] = useState<'profile' | 'security' | 'notifications'>('profile');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  // Account settings form state
  const [accountForm, setAccountForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    emailNotifications: true,
    pushNotifications: true,
    taskReminders: true,
    approvalAlerts: true,
    twoFactorEnabled: false,
    sessionTimeout: '30',
  });

  const handleAccountSave = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 2000);
  };

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    setIsProfileMenuOpen(false);
    // Here would be actual logout logic
    navigate('/');
  };

  return (
    <div className={`fixed left-0 top-0 h-full ${collapsed ? 'w-20' : 'w-60'} bg-[#0F172A] text-white flex flex-col transition-all duration-300`}>
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-3'}`}>
          <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center flex-shrink-0">
            <DescriptionOutlined sx={{ fontSize: 20 }} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <div className="font-bold text-lg text-white">AI-СЭД</div>
              <div className="text-xs text-slate-400">Партнер Нефть</div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuSections.map((section) => (
          <div key={section.title} className="mb-6">
            {!collapsed && (
              <div className="px-6 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {section.title}
              </div>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`
                      flex items-center ${collapsed ? 'justify-center px-0 py-3' : 'justify-between px-6 py-2.5'} text-sm font-medium
                      transition-all duration-200 relative
                      ${
                        isActive
                          ? 'bg-blue-500/20 text-white border-l-3 border-blue-500'
                          : 'text-slate-300 hover:bg-slate-800/50 hover:text-white border-l-3 border-transparent'
                      }
                    `}
                    style={{ borderLeftWidth: '3px' }}
                    title={collapsed ? item.label : undefined}
                  >
                    <div className={`flex items-center ${collapsed ? '' : 'space-x-3'}`}>
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </div>
                    {item.badge && !collapsed && (
                      <span className="w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                    {item.badge && collapsed && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-slate-700/50 relative">
        <button
          onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
          className={`w-full flex items-center ${collapsed ? 'justify-center' : 'space-x-2'} hover:bg-slate-800/50 rounded-lg p-1.5 -m-1.5 transition-colors`}
        >
          <Avatar initials={currentUser.initials} size="sm" />
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0 text-left">
                <div className="text-sm font-medium text-white truncate">{currentUser.name.split(' ').slice(0, 2).join(' ')}</div>
              </div>
              <KeyboardArrowDownOutlined
                sx={{ fontSize: 16 }}
                className={`text-slate-400 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}
              />
            </>
          )}
        </button>

        {/* Profile Dropdown Menu */}
        {isProfileMenuOpen && !collapsed && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden">
            <div className="py-2">
              <button
                onClick={() => {
                  navigate('/users/1', { state: { from: 'sidebar', fromLabel: 'Главная', fromPath: '/' } });
                  setIsProfileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <PersonOutlined sx={{ fontSize: 18 }} />
                <span>Мой профиль</span>
              </button>
              <button
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  setIsAccountSettingsOpen(true);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <ManageAccountsOutlined sx={{ fontSize: 18 }} />
                <span>Настройки аккаунта</span>
              </button>
              <div className="border-t border-slate-700 my-1"></div>
              <button
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  setIsLogoutModalOpen(true);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-red-400 hover:bg-slate-700 hover:text-red-300 transition-colors"
              >
                <LogoutOutlined sx={{ fontSize: 18 }} />
                <span>Выйти</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Logout Confirmation Modal - rendered via Portal */}
      {isLogoutModalOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsLogoutModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 overflow-hidden">
            {/* Header */}
            <div className="flex items-center space-x-3 px-6 py-5 border-b border-slate-200">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <LogoutOutlined className="text-red-600" sx={{ fontSize: 24 }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Выход из системы</h3>
                <p className="text-sm text-slate-500">Подтвердите действие</p>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <p className="text-sm text-slate-600">
                Вы уверены, что хотите выйти из системы? Все несохраненные данные будут потеряны.
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setIsLogoutModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Отмена
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Выйти
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Account Settings Modal */}
      {isAccountSettingsOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsAccountSettingsOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <ManageAccountsOutlined className="text-blue-600" sx={{ fontSize: 22 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Настройки аккаунта</h3>
                  <p className="text-sm text-slate-500">{currentUser.name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsAccountSettingsOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center space-x-1 px-6 py-3 border-b border-slate-200 flex-shrink-0">
              <button
                onClick={() => setAccountSettingsTab('profile')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  accountSettingsTab === 'profile'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <PersonOutlined sx={{ fontSize: 18 }} />
                <span>Профиль</span>
              </button>
              <button
                onClick={() => setAccountSettingsTab('security')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  accountSettingsTab === 'security'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <SecurityOutlined sx={{ fontSize: 18 }} />
                <span>Безопасность</span>
              </button>
              <button
                onClick={() => setAccountSettingsTab('notifications')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  accountSettingsTab === 'notifications'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <NotificationsOutlined sx={{ fontSize: 18 }} />
                <span>Уведомления</span>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Profile Tab */}
              {accountSettingsTab === 'profile' && (
                <div className="space-y-5">
                  <div className="flex items-center space-x-4 pb-5 border-b border-slate-200">
                    <Avatar initials={currentUser.initials} size="lg" />
                    <div>
                      <button className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                        Изменить фото
                      </button>
                      <p className="text-xs text-slate-500 mt-1">JPG или PNG, макс. 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">ФИО</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={accountForm.name}
                          onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                          className="w-full px-3 py-2 pl-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                        <PersonOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" sx={{ fontSize: 18 }} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Должность</label>
                      <input
                        type="text"
                        value={currentUser.position}
                        disabled
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                      <div className="relative">
                        <input
                          type="email"
                          value={accountForm.email}
                          onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                          className="w-full px-3 py-2 pl-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                        <EmailOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" sx={{ fontSize: 18 }} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={accountForm.phone}
                          onChange={(e) => setAccountForm({ ...accountForm, phone: e.target.value })}
                          className="w-full px-3 py-2 pl-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                        <PhoneOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" sx={{ fontSize: 18 }} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Отдел</label>
                    <input
                      type="text"
                      value={currentUser.department}
                      disabled
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 text-sm"
                    />
                    <p className="text-xs text-slate-500 mt-1">Для изменения отдела обратитесь к администратору</p>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {accountSettingsTab === 'security' && (
                <div className="space-y-5">
                  <div className="pb-5 border-b border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-900 mb-4">Изменить пароль</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Текущий пароль</label>
                        <div className="relative">
                          <input
                            type="password"
                            value={accountForm.currentPassword}
                            onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
                            placeholder="Введите текущий пароль"
                            className="w-full px-3 py-2 pl-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          />
                          <LockOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" sx={{ fontSize: 18 }} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Новый пароль</label>
                          <input
                            type="password"
                            value={accountForm.newPassword}
                            onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })}
                            placeholder="Минимум 8 символов"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Подтвердите пароль</label>
                          <input
                            type="password"
                            value={accountForm.confirmPassword}
                            onChange={(e) => setAccountForm({ ...accountForm, confirmPassword: e.target.value })}
                            placeholder="Повторите пароль"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pb-5 border-b border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-900 mb-4">Двухфакторная аутентификация</h4>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${accountForm.twoFactorEnabled ? 'bg-green-100' : 'bg-slate-200'}`}>
                          <SecurityOutlined className={accountForm.twoFactorEnabled ? 'text-green-600' : 'text-slate-400'} sx={{ fontSize: 20 }} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">2FA через приложение</p>
                          <p className="text-xs text-slate-500">{accountForm.twoFactorEnabled ? 'Включена' : 'Не настроена'}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setAccountForm({ ...accountForm, twoFactorEnabled: !accountForm.twoFactorEnabled })}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                          accountForm.twoFactorEnabled ? 'bg-green-500' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            accountForm.twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-4">Таймаут сессии</h4>
                    <select
                      value={accountForm.sessionTimeout}
                      onChange={(e) => setAccountForm({ ...accountForm, sessionTimeout: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="15">15 минут</option>
                      <option value="30">30 минут</option>
                      <option value="60">1 час</option>
                      <option value="120">2 часа</option>
                      <option value="never">Никогда</option>
                    </select>
                    <p className="text-xs text-slate-500 mt-1">Автоматический выход при неактивности</p>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {accountSettingsTab === 'notifications' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex-1 pr-4">
                      <h4 className="text-sm font-medium text-slate-900">Email уведомления</h4>
                      <p className="text-xs text-slate-500">Получать уведомления на почту</p>
                    </div>
                    <button
                      onClick={() => setAccountForm({ ...accountForm, emailNotifications: !accountForm.emailNotifications })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                        accountForm.emailNotifications ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          accountForm.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex-1 pr-4">
                      <h4 className="text-sm font-medium text-slate-900">Push уведомления</h4>
                      <p className="text-xs text-slate-500">Уведомления в браузере</p>
                    </div>
                    <button
                      onClick={() => setAccountForm({ ...accountForm, pushNotifications: !accountForm.pushNotifications })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                        accountForm.pushNotifications ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          accountForm.pushNotifications ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex-1 pr-4">
                      <h4 className="text-sm font-medium text-slate-900">Напоминания о задачах</h4>
                      <p className="text-xs text-slate-500">Уведомления о сроках и дедлайнах</p>
                    </div>
                    <button
                      onClick={() => setAccountForm({ ...accountForm, taskReminders: !accountForm.taskReminders })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                        accountForm.taskReminders ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          accountForm.taskReminders ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div className="flex-1 pr-4">
                      <h4 className="text-sm font-medium text-slate-900">Оповещения о согласованиях</h4>
                      <p className="text-xs text-slate-500">Уведомления о новых документах на согласование</p>
                    </div>
                    <button
                      onClick={() => setAccountForm({ ...accountForm, approvalAlerts: !accountForm.approvalAlerts })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                        accountForm.approvalAlerts ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          accountForm.approvalAlerts ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200 flex-shrink-0">
              {showSaveSuccess ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircleOutlined sx={{ fontSize: 18 }} />
                  <span className="text-sm font-medium">Сохранено</span>
                </div>
              ) : (
                <div />
              )}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsAccountSettingsOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Отмена
                </button>
                <button
                  onClick={handleAccountSave}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Сохранить
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
