import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import PeopleOutlined from '@mui/icons-material/PeopleOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import PersonOffOutlined from '@mui/icons-material/PersonOffOutlined';
import PersonAddOutlined from '@mui/icons-material/PersonAddOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import GetAppOutlined from '@mui/icons-material/GetAppOutlined';
import { useUsers } from '../context/UsersContext';

export const Users: React.FC = () => {
  const navigate = useNavigate();
  const { users } = useUsers();
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'inactive' | 'departments'>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Filter users based on all criteria
  const filteredUsers = users.filter(user => {
    // Filter by tab
    if (activeTab === 'active' && !user.isOnline) return false;
    if (activeTab === 'inactive' && user.isOnline) return false;

    // Filter by department
    if (selectedDepartment !== 'all') {
      const departmentMap: Record<string, string> = {
        'Финансовый': 'Финансовый отдел',
        'Юридический': 'Юридический отдел',
        'Коммерческий': 'Коммерческий отдел',
        'Бухгалтерия': 'Бухгалтерия',
        'Закупки': 'Закупки',
        'IT-отдел': 'IT-отдел',
        'Администрация': 'Администрация',
      };
      const fullDepartmentName = departmentMap[selectedDepartment] || selectedDepartment;
      if (user.department !== fullDepartmentName) return false;
    }

    // Filter by role
    if (selectedRole !== 'all') {
      const roleMap: Record<string, string> = {
        'Админ': 'АДМИН',
        'Менеджер': 'МЕНЕДЖЕР',
        'Специалист': 'СПЕЦИАЛИСТ',
      };
      const fullRoleName = roleMap[selectedRole] || selectedRole;
      if (user.role !== fullRoleName) return false;
    }

    // Filter by status
    if (selectedStatus !== 'all') {
      if (user.status !== selectedStatus) return false;
    }

    return true;
  });

  const totalUsers = 87;
  const activeUsers = 68;
  const offlineUsers = 19;
  const newUsers = 3;

  return (
    <Layout
      title="Пользователи"
      subtitle=""
    >
      {/* Header with Filters */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-3">
          {/* Department Filter */}
          <div className="relative">
            <select
              className="px-4 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="all">Все отделы</option>
              <option value="Финансовый">Финансовый</option>
              <option value="Юридический">Юридический</option>
              <option value="Коммерческий">Коммерческий</option>
              <option value="Бухгалтерия">Бухгалтерия</option>
              <option value="Закупки">Закупки</option>
              <option value="IT-отдел">IT-отдел</option>
              <option value="Администрация">Администрация</option>
            </select>
            <KeyboardArrowDownOutlined
              sx={{ fontSize: 18 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>

          {/* Role Filter */}
          <div className="relative">
            <select
              className="px-4 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="all">Все роли</option>
              <option value="Админ">Админ</option>
              <option value="Менеджер">Менеджер</option>
              <option value="Специалист">Специалист</option>
            </select>
            <KeyboardArrowDownOutlined
              sx={{ fontSize: 18 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              className="px-4 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">Все статусы</option>
              <option value="Онлайн">Онлайн</option>
              <option value="Оффлайн">Оффлайн</option>
            </select>
            <KeyboardArrowDownOutlined
              sx={{ fontSize: 18 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <GetAppOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Экспорт
          </Button>
          <Button variant="primary" onClick={() => navigate('/users/create')}>
            <PersonAddOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Добавить пользователя
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {/* Metric 1 - Total Users */}
        <Card className="p-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
              <PeopleOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
            </div>
            <div className="min-w-0">
              <div className="text-2xl font-bold text-slate-900">{totalUsers}</div>
              <p className="text-xs text-slate-600">Всего пользователей</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 mt-2 pl-[52px]">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">+3 за месяц</span>
          </div>
        </Card>

        {/* Metric 2 - Active */}
        <Card className="p-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-green-600" />
            </div>
            <div className="min-w-0">
              <div className="text-2xl font-bold text-slate-900">{activeUsers}</div>
              <p className="text-xs text-slate-600">Активных</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 mt-2 pl-[52px]">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">+2 за неделю</span>
          </div>
        </Card>

        {/* Metric 3 - Offline */}
        <Card className="p-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
              <PersonOffOutlined sx={{ fontSize: 20 }} className="text-red-600" />
            </div>
            <div className="min-w-0">
              <div className="text-2xl font-bold text-slate-900">{offlineUsers}</div>
              <p className="text-xs text-slate-600">Оффлайн</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 mt-2 pl-[52px]">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-red-500 transform rotate-180" />
            <span className="text-xs text-red-500 font-medium">-5 за неделю</span>
          </div>
        </Card>

        {/* Metric 4 - New */}
        <Card className="p-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
              <PersonAddOutlined sx={{ fontSize: 20 }} className="text-purple-600" />
            </div>
            <div className="min-w-0">
              <div className="text-2xl font-bold text-slate-900">{newUsers}</div>
              <p className="text-xs text-slate-600">Новых</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 mt-2 pl-[52px]">
            <span className="text-xs text-slate-500">за неделю</span>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2">
          <Button
            variant={activeTab === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('all')}
          >
            Все ({totalUsers})
          </Button>
          <Button
            variant={activeTab === 'active' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('active')}
          >
            Активные ({activeUsers})
          </Button>
          <Button
            variant={activeTab === 'inactive' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('inactive')}
          >
            Неактивные ({offlineUsers})
          </Button>
          <Button
            variant={activeTab === 'departments' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('departments')}
          >
            Отделы (6)
          </Button>
        </div>
      </div>

      {/* Users Table */}
      <Card className="p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">ПОЛЬЗОВАТЕЛЬ</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">КОНТАКТЫ</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">ОТДЕЛ</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">РОЛЬ</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">СТАТУС</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase">ДЕЙСТВИЯ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    {/* User */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full ${user.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                          {user.initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-600">{user.position}</p>
                        </div>
                      </div>
                    </td>

                    {/* Contacts */}
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-900">{user.email}</p>
                      <p className="text-xs text-slate-600">Последний вход: {user.lastSeen}</p>
                    </td>

                    {/* Department */}
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-900">{user.department}</p>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${user.roleColor}`}>
                        {user.role}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${user.statusColor}`}>
                        <span className={`w-2 h-2 rounded-full mr-2 ${user.isOnline ? 'bg-green-600' : 'bg-slate-400'}`}></span>
                        {user.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-center">
                      <button
                        className="p-1 hover:bg-slate-100 rounded transition-colors"
                        onClick={() => navigate(`/users/${user.id}`, { state: { from: 'users', fromLabel: 'Пользователи', fromPath: '/users' } })}
                      >
                        <VisibilityOutlined sx={{ fontSize: 20 }} className="text-slate-600" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <p className="text-slate-500 mb-2">Пользователи не найдены</p>
                    <p className="text-sm text-slate-400">Попробуйте изменить фильтры или вкладку</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
          <p className="text-sm text-slate-600">
            Показано 1-7 из 1,245 записей
          </p>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              {'<'}
            </button>
            <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              2
            </button>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              3
            </button>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              4
            </button>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              5
            </button>
            <span className="px-2 text-slate-600">...</span>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              178
            </button>
            <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              {'>'}
            </button>
          </div>
          <button className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            Показать: 7
          </button>
        </div>
      </Card>
    </Layout>
  );
};
