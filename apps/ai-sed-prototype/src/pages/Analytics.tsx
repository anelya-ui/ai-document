import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import GetAppOutlined from '@mui/icons-material/GetAppOutlined';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import GavelOutlined from '@mui/icons-material/GavelOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import PeopleOutlined from '@mui/icons-material/PeopleOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import AttachMoneyOutlined from '@mui/icons-material/AttachMoneyOutlined';
import DoneAllOutlined from '@mui/icons-material/DoneAllOutlined';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  documentFlowData,
  statusDistribution,
  topCounterparties,
  departmentApprovalTime,
} from '../data/analytics';

export const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [chartPeriod, setChartPeriod] = useState('month');

  return (
    <Layout
      title="Аналитика"
      subtitle=""
    >
      {/* Header with Filters */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-3">
          {/* Period Filter */}
          <div className="relative">
            <select className="pl-10 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer">
              <option>За месяц</option>
              <option>За неделю</option>
              <option>За год</option>
            </select>
            <CalendarTodayOutlined
              sx={{ fontSize: 18 }}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
            <KeyboardArrowDownOutlined
              sx={{ fontSize: 18 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>

          {/* Department Filter */}
          <div className="relative">
            <select className="px-4 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer">
              <option>Все отделы</option>
              <option>Финансовый</option>
              <option>Юридический</option>
              <option>Коммерческий</option>
              <option>Бухгалтерия</option>
            </select>
            <KeyboardArrowDownOutlined
              sx={{ fontSize: 18 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
            />
          </div>

          {/* Document Type Filter */}
          <div className="relative">
            <select className="px-4 pr-10 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white hover:border-blue-500 transition-colors cursor-pointer">
              <option>Все типы документов</option>
              <option>Договоры</option>
              <option>Счета</option>
              <option>Акты</option>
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
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <AccountCircleOutlined sx={{ fontSize: 24 }} className="text-slate-600" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-slate-200">
        <div className="flex space-x-1">
          {[
            { id: 'overview', label: 'Обзор', icon: <DescriptionOutlined sx={{ fontSize: 18 }} /> },
            { id: 'documents', label: 'Документы', icon: <DescriptionOutlined sx={{ fontSize: 18 }} /> },
            { id: 'approvals', label: 'Согласования', icon: <CheckCircleOutlined sx={{ fontSize: 18 }} /> },
            { id: 'counterparties', label: 'Контрагенты', icon: <BusinessOutlined sx={{ fontSize: 18 }} /> },
            { id: 'employees', label: 'Сотрудники', icon: <PeopleOutlined sx={{ fontSize: 18 }} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <>
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {/* Metric 1 - Documents */}
        <Card className="p-3">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <DescriptionOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">1,247</div>
          <div className="flex items-center space-x-1 mb-0.5">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">+12%</span>
          </div>
          <p className="text-xs text-slate-600">Документов за этот месяц</p>
        </Card>

        {/* Metric 2 - Average Time */}
        <Card className="p-3">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">2.3 дня</div>
          <div className="flex items-center space-x-1 mb-0.5">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">-0.5 дня</span>
          </div>
          <p className="text-xs text-slate-600">Средний срок согласования</p>
        </Card>

        {/* Metric 3 - Total Amount */}
        <Card className="p-3">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
              <AttachMoneyOutlined sx={{ fontSize: 20 }} className="text-orange-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">124.5M</div>
          <div className="flex items-center space-x-1 mb-0.5">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">+8%</span>
          </div>
          <p className="text-xs text-slate-600">Общая сумма договоров (сом)</p>
        </Card>

        {/* Metric 4 - Success Rate */}
        <Card className="p-3">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <DoneAllOutlined sx={{ fontSize: 20 }} className="text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">89%</div>
          <div className="flex items-center space-x-1 mb-0.5">
            <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">+3%</span>
          </div>
          <p className="text-xs text-slate-600">Успешно утверждено</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Document Flow Chart */}
        <Card className="p-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">
              Динамика документооборота
            </h3>
            <div className="flex space-x-1">
              {['day', 'week', 'month'].map((period) => (
                <button
                  key={period}
                  onClick={() => setChartPeriod(period)}
                  className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                    chartPeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {period === 'day' ? 'День' : period === 'week' ? 'Неделя' : 'Месяц'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={documentFlowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="Договоры" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Счета" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Акты" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Status Distribution */}
        <Card className="p-3">
          <h3 className="text-base font-semibold text-slate-900 mb-4">
            Статусы документов
          </h3>
          <div className="flex items-center justify-between">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={2}
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col space-y-2 w-2/5">
              {statusDistribution.map((entry, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    />
                    <span className="text-xs text-slate-700">{entry.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-900">
                    {entry.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Top Counterparties & Department Approval Time */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Top Counterparties */}
        <Card className="p-3">
          <h3 className="text-base font-semibold text-slate-900 mb-3">
            Топ-5 контрагентов по суммам
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">№</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">Контрагент</th>
                  <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">Сумма</th>
                  <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">Документов</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {topCounterparties.map((cp, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm">
                      <span className="text-blue-600 font-semibold">{index + 1}</span>
                    </td>
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">{cp.name}</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">
                      {(cp.amount / 1000000).toFixed(1)}M сом
                    </td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">{cp.documents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Department Approval Time */}
        <Card className="p-3">
          <h3 className="text-base font-semibold text-slate-900 mb-3">
            Средний срок согласования по отделам
          </h3>
          <div className="space-y-3">
            {departmentApprovalTime.map((dept, index) => {
              const getColor = (days: number) => {
                if (days < 2) return '#22C55E'; // green
                if (days <= 3) return '#F59E0B'; // orange
                return '#EF4444'; // red
              };
              const color = getColor(dept.days);
              const percentage = (dept.days / 4) * 100; // 4 days is max for scale

              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">{dept.department}</span>
                    <span className="text-xs font-semibold text-slate-900">{dept.days} дня</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-6">
                    <div
                      className="h-6 rounded-full flex items-center px-2 transition-all duration-300"
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor: color,
                      }}
                    >
                      <span className="text-xs font-medium text-white">{dept.days} дня</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center space-x-4 mt-4 pt-3 border-t border-slate-200">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="text-xs text-slate-600">{'<2 дней'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span className="text-xs text-slate-600">2-3 дней</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-xs text-slate-600">{'>3 дней'}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Overdue Tasks */}
      <Card className="p-3">
        <h3 className="text-base font-semibold text-slate-900 mb-3">
          Просроченные задачи
        </h3>
        <div className="space-y-3">
          {/* Task 1 */}
          <div className="border-l-4 border-red-500 bg-red-50 rounded-r-lg p-3">
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-0.5">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <h4 className="text-sm font-semibold text-slate-900">Договор №2024-456</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Просрочено на 3 дня • Застрело: Юридический отдел
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Button variant="outline" size="sm">
                Эскалировать
              </Button>
              <Button variant="outline" size="sm">
                Напомнить
              </Button>
              <Button variant="outline" size="sm">
                Подробнее
              </Button>
            </div>
          </div>

          {/* Task 2 */}
          <div className="border-l-4 border-orange-500 bg-orange-50 rounded-r-lg p-3">
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-0.5">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <h4 className="text-sm font-semibold text-slate-900">Счет №892</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Просрочено на 1 день • Застрело: Финансовый директор (Петрова А.С.)
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Button variant="outline" size="sm">
                Напомнить
              </Button>
              <Button variant="outline" size="sm">
                Подробнее
              </Button>
            </div>
          </div>

          {/* Task 3 */}
          <div className="border-l-4 border-orange-500 bg-orange-50 rounded-r-lg p-3">
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-0.5">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <h4 className="text-sm font-semibold text-slate-900">Акт №334</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Просрочено на 1 день • Застрело: Главный бухгалтер (Абдыкалов Т.А.)
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <Button variant="outline" size="sm">
                Напомнить
              </Button>
              <Button variant="outline" size="sm">
                Подробнее
              </Button>
            </div>
          </div>
        </div>
      </Card>
        </>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <>
          {/* Metrics for Documents */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {/* Metric 1 - Total Documents */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <DescriptionOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">1,247</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+12%</span>
              </div>
              <p className="text-xs text-slate-600">Всего документов</p>
            </Card>

            {/* Metric 2 - Created This Month */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-green-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">156</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-red-500 transform rotate-180" />
                <span className="text-xs text-red-500 font-medium">-8%</span>
              </div>
              <p className="text-xs text-slate-600">Создано за месяц</p>
            </Card>

            {/* Metric 3 - Average Size */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <DescriptionOutlined sx={{ fontSize: 20 }} className="text-orange-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">1.8 МБ</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+0.3 МБ</span>
              </div>
              <p className="text-xs text-slate-600">Средний размер</p>
            </Card>

            {/* Metric 4 - Active Creators */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <PeopleOutlined sx={{ fontSize: 20 }} className="text-purple-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">87</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+3</span>
              </div>
              <p className="text-xs text-slate-600">Активных создателей</p>
            </Card>
          </div>

          {/* Document Types & Creation Dynamics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Document Types - Quantity */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Количество по типам
              </h3>
              <div className="space-y-3">
                {/* Договоры */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Договоры</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">487</span>
                      <span className="text-xs text-slate-600">39%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-6">
                    <div className="h-6 rounded-full bg-blue-600 flex items-center justify-between px-2" style={{ width: '39%' }}>
                      <span className="text-xs font-medium text-white">487</span>
                      <span className="text-xs font-medium text-white">39%</span>
                    </div>
                  </div>
                </div>

                {/* Счета */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Счета</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">352</span>
                      <span className="text-xs text-slate-600">27%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-6">
                    <div className="h-6 rounded-full bg-orange-500 flex items-center justify-between px-2" style={{ width: '27%' }}>
                      <span className="text-xs font-medium text-white">352</span>
                      <span className="text-xs font-medium text-white">27%</span>
                    </div>
                  </div>
                </div>

                {/* Акты */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Акты</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">256</span>
                      <span className="text-xs text-slate-600">21%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-6">
                    <div className="h-6 rounded-full bg-green-500 flex items-center justify-between px-2" style={{ width: '21%' }}>
                      <span className="text-xs font-medium text-white">256</span>
                      <span className="text-xs font-medium text-white">21%</span>
                    </div>
                  </div>
                </div>

                {/* ТТН */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">ТТН</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">162</span>
                      <span className="text-xs text-slate-600">13%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-6">
                    <div className="h-6 rounded-full bg-purple-500 flex items-center justify-between px-2" style={{ width: '13%' }}>
                      <span className="text-xs font-medium text-white">162</span>
                      <span className="text-xs font-medium text-white">13%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Creation Dynamics Chart */}
            <Card className="p-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-900">
                  Динамика создания
                </h3>
                <div className="flex space-x-1">
                  <button className="px-2 py-1 text-xs rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                    7 дней
                  </button>
                  <button className="px-2 py-1 text-xs rounded-lg bg-blue-600 text-white">
                    30 дней
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={documentFlowData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="Договоры" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Average Document Sizes & Top Document Creators */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Average Document Sizes */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Средний размер документов
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">Договоры</p>
                  <p className="text-lg font-bold text-slate-900">2.8 <span className="text-xs">МБ</span></p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">Счета</p>
                  <p className="text-lg font-bold text-slate-900">456 <span className="text-xs">КБ</span></p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">Акты</p>
                  <p className="text-lg font-bold text-slate-900">1.2 <span className="text-xs">МБ</span></p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">ТТН</p>
                  <p className="text-lg font-bold text-slate-900">898 <span className="text-xs">КБ</span></p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">Доверенности</p>
                  <p className="text-lg font-bold text-slate-900">324 <span className="text-xs">КБ</span></p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-slate-600 mb-1">Прочие</p>
                  <p className="text-lg font-bold text-slate-900">1.5 <span className="text-xs">МБ</span></p>
                </div>
              </div>
            </Card>

            {/* Top Document Creators */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-3">
                Топ создателей документов
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">№</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ФИО</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">Отдел</th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">Создано</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm">
                        <span className="text-blue-600 font-semibold">1</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Иванов Иван Иванович</td>
                      <td className="px-4 py-2 text-sm text-slate-600">Финансовый</td>
                      <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">87</td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm">
                        <span className="text-blue-600 font-semibold">2</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Петрова Анна Сергеевна</td>
                      <td className="px-4 py-2 text-sm text-slate-600">Юридический</td>
                      <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">76</td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm">
                        <span className="text-blue-600 font-semibold">3</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Сидорова Петр Кириллович</td>
                      <td className="px-4 py-2 text-sm text-slate-600">Коммерческий</td>
                      <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">65</td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm">
                        <span className="text-blue-600 font-semibold">4</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Козлова Елена Владимировна</td>
                      <td className="px-4 py-2 text-sm text-slate-600">Бухгалтерия</td>
                      <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">54</td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm">
                        <span className="text-blue-600 font-semibold">5</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Абдыкалыков Темир Асанбекович</td>
                      <td className="px-4 py-2 text-sm text-slate-600">Закупки</td>
                      <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">48</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Activity by Day and Time - Heatmap */}
          <Card className="p-3 mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Активность по дням недели и времени
            </h3>
            <div className="overflow-x-auto">
              <div className="inline-block min-w-full">
                {/* Header Row */}
                <div className="flex items-center mb-2">
                  <div className="w-20 flex-shrink-0"></div>
                  <div className="flex gap-2 flex-1">
                    {['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'].map((day) => (
                      <div key={day} className="flex-1 text-center">
                        <span className="text-xs font-semibold text-slate-600">{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Data Rows */}
                <div className="space-y-2">
                  {/* 09:00 Row */}
                  <div className="flex items-center">
                    <div className="w-20 flex-shrink-0 pr-4">
                      <span className="text-xs font-semibold text-slate-600">09:00</span>
                    </div>
                    <div className="flex gap-2 flex-1">
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fca5a5', color: '#fff' }}>32</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#f87171', color: '#fff' }}>38</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#f87171', color: '#fff' }}>38</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fca5a5', color: '#fff' }}>34</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>28</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">5</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">2</div>
                    </div>
                  </div>

                  {/* 12:00 Row */}
                  <div className="flex items-center">
                    <div className="w-20 flex-shrink-0 pr-4">
                      <span className="text-xs font-semibold text-slate-600">12:00</span>
                    </div>
                    <div className="flex gap-2 flex-1">
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#dc2626', color: '#fff' }}>45</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#dc2626', color: '#fff' }}>43</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#dc2626', color: '#fff' }}>50</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#dc2626', color: '#fff' }}>47</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fca5a5', color: '#fff' }}>35</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">7</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">3</div>
                    </div>
                  </div>

                  {/* 15:00 Row */}
                  <div className="flex items-center">
                    <div className="w-20 flex-shrink-0 pr-4">
                      <span className="text-xs font-semibold text-slate-600">15:00</span>
                    </div>
                    <div className="flex gap-2 flex-1">
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>24</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#f87171', color: '#fff' }}>42</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#f87171', color: '#fff' }}>36</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#f97316', color: '#fff' }}>30</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>25</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">6</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">2</div>
                    </div>
                  </div>

                  {/* 18:00 Row */}
                  <div className="flex items-center">
                    <div className="w-20 flex-shrink-0 pr-4">
                      <span className="text-xs font-semibold text-slate-600">18:00</span>
                    </div>
                    <div className="flex gap-2 flex-1">
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>22</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>26</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>25</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>27</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: '#fed7aa', color: '#000' }}>18</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">4</div>
                      <div className="flex-1 rounded-lg py-2 text-center text-xs font-semibold bg-slate-100 text-slate-400">1</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-4 rounded" style={{ backgroundColor: '#e0e7ff' }}></div>
                <span className="text-xs text-slate-600">Низкая (0-10)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-4 rounded" style={{ backgroundColor: '#fed7aa' }}></div>
                <span className="text-xs text-slate-600">Средняя (11-25)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-4 rounded" style={{ backgroundColor: '#f87171' }}></div>
                <span className="text-xs text-slate-600">Высокая (26-40)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-4 rounded" style={{ backgroundColor: '#dc2626' }}></div>
                <span className="text-xs text-slate-600">Очень высокая (41+)</span>
              </div>
            </div>
          </Card>

          {/* AI Insights */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-3">
            <h3 className="text-base font-semibold text-slate-900 mb-3">
              AI-находки и рекомендации
            </h3>
            <div className="space-y-2">
              <div className="bg-white rounded-lg p-3 flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-700">
                  <span className="font-bold text-blue-600">12% договоров</span> содержат ошибки в реквизитах контрагентов. Рекомендуем внедрить автоматическую проверку при создании.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-700">
                  Счета <span className="font-bold text-blue-600">по средам создаются на 30% чаще</span>, чем в другие дни. Это может указывать на оптимальный день для финансовых операций.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-700">
                  <span className="font-bold text-blue-600">5 документов</span> ожидают подписи более 7 дней. Возможно, они потерялись в системе. Рекомендуем эскалацию.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-700">
                  Средний размер договоров <span className="font-bold text-blue-600">вырос на 15%</span> за последние 3 месяца. Рассмотрите оптимизацию хранения или сжатие файлов.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-700">
                  Пиковая активность приходится на <span className="font-bold text-blue-600">12:00-15:00</span> в среду. Планируйте важные задачи на это время для максимальной эффективности.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Approvals Tab */}
      {activeTab === 'approvals' && (
        <>
          {/* Metrics for Approvals */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {/* Metric 1 - Average Time */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">2.3 дня</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">-0.5 дней</span>
              </div>
              <p className="text-xs text-slate-600">Средний срок</p>
            </Card>

            {/* Metric 2 - Approved */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-green-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">897</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+15%</span>
              </div>
              <p className="text-xs text-slate-600">Утверждено</p>
            </Card>

            {/* Metric 3 - In Progress */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-orange-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">312</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-red-500 transform rotate-180" />
                <span className="text-xs text-red-500 font-medium">+8%</span>
              </div>
              <p className="text-xs text-slate-600">На согласовании</p>
            </Card>

            {/* Metric 4 - Rejected */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <GavelOutlined sx={{ fontSize: 20 }} className="text-red-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">38</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-red-500 transform rotate-180" />
                <span className="text-xs text-red-500 font-medium">+2%</span>
              </div>
              <p className="text-xs text-slate-600">Отклонено</p>
            </Card>
          </div>

          {/* Approval Funnel & Bottlenecks */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Approval Funnel */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Воронка согласования
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Создано</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">1,247</span>
                      <span className="text-xs text-slate-600">100%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-blue-600 flex items-center justify-between px-3" style={{ width: '100%' }}>
                      <span className="text-xs font-medium text-white">1,247</span>
                      <span className="text-xs font-medium text-white">100%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">На согласовании</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">934</span>
                      <span className="text-xs text-slate-600">75%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-blue-400 flex items-center justify-between px-3" style={{ width: '75%' }}>
                      <span className="text-xs font-medium text-white">934</span>
                      <span className="text-xs font-medium text-white">75%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Утверждено</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">686</span>
                      <span className="text-xs text-slate-600">55%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-green-500 flex items-center justify-between px-3" style={{ width: '55%' }}>
                      <span className="text-xs font-medium text-white">686</span>
                      <span className="text-xs font-medium text-white">55%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900">Отклонено</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold text-slate-900">187</span>
                      <span className="text-xs text-slate-600">15%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-red-500 flex items-center justify-between px-3" style={{ width: '15%' }}>
                      <span className="text-xs font-medium text-white">187</span>
                      <span className="text-xs font-medium text-white">15%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600 mb-0.5">72%</div>
                <div className="text-xs text-slate-600">Конверсия в утверждение</div>
              </div>
            </Card>

            {/* Bottlenecks */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Узкие места
              </h3>
              <div className="space-y-3">
                {/* Bottleneck 1 */}
                <div className="border-l-4 border-red-500 bg-red-50 rounded-r-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-xs">1</div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">Юридический отдел</h4>
                        <p className="text-xs text-slate-600">СРЕДНИЙ СРОК</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-600">ПРОСРОЧЕК</div>
                      <div className="text-base font-bold text-red-600">23</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xl font-bold text-red-600">3.8 дня</div>
                    <div className="text-right">
                      <div className="text-xs text-slate-600">В ОЧЕРЕДИ</div>
                      <div className="text-base font-bold text-slate-900">67</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">Детали</Button>
                    <Button variant="outline" size="sm">Эскалировать</Button>
                  </div>
                </div>

                {/* Bottleneck 2 */}
                <div className="border-l-4 border-orange-500 bg-orange-50 rounded-r-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs">2</div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">Финансовый директор</h4>
                        <p className="text-xs text-slate-600">СРЕДНИЙ СРОК</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-600">ПРОСРОЧЕК</div>
                      <div className="text-base font-bold text-orange-600">15</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xl font-bold text-orange-600">2.9 дня</div>
                    <div className="text-right">
                      <div className="text-xs text-slate-600">В ОЧЕРЕДИ</div>
                      <div className="text-base font-bold text-slate-900">42</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">Детали</Button>
                    <Button variant="outline" size="sm">Напомнить</Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Rejection Reasons & Route Efficiency */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Rejection Reasons - Pie Chart */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Причины отклонений
              </h3>
              <div className="flex items-center justify-between">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Ошибки в данных', value: 65, color: '#EF4444' },
                        { name: 'Несоответствие', value: 30, color: '#94A3B8' },
                        { name: 'Нет документов', value: 15, color: '#22C55E' },
                        { name: 'Прочее', value: 10, color: '#CBD5E1' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {[
                        { name: 'Ошибки в данных', value: 65, color: '#EF4444' },
                        { name: 'Несоответствие', value: 30, color: '#94A3B8' },
                        { name: 'Нет документов', value: 15, color: '#22C55E' },
                        { name: 'Прочее', value: 10, color: '#CBD5E1' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col space-y-3 w-2/5">
                  {[
                    { name: 'Ошибки в данных', value: 65, color: '#EF4444' },
                    { name: 'Несоответствие', value: 30, color: '#94A3B8' },
                    { name: 'Нет документов', value: 15, color: '#22C55E' },
                    { name: 'Прочее', value: 10, color: '#CBD5E1' },
                  ].map((entry, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-sm text-slate-700">{entry.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900">
                        {entry.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Route Efficiency Table */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-3">
                Эффективность маршрутов
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">МАРШРУТ</th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">КОЛ-ВО</th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">СР. СРОК</th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">УСПЕШНОСТЬ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Стандартный</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-600">847</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-900">2.1 дня</td>
                      <td className="px-4 py-2 text-sm text-right">
                        <span className="text-green-600 font-semibold">95%</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Срочный</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-600">156</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-900">0.8 дня</td>
                      <td className="px-4 py-2 text-sm text-right">
                        <span className="text-orange-500 font-semibold">88%</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Крупная сумма</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-600">89</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-900">4.2 дня</td>
                      <td className="px-4 py-2 text-sm text-right">
                        <span className="text-green-600 font-semibold">92%</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">Ручной</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-600">45</td>
                      <td className="px-4 py-2 text-sm text-right text-slate-900">3.5 дня</td>
                      <td className="px-4 py-2 text-sm text-right">
                        <span className="text-red-600 font-semibold">78%</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Approver Rankings */}
          <Card className="p-3">
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Рейтинг согласующих
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {/* Top 5 Fastest */}
              <div>
                <h4 className="text-xs font-semibold text-slate-700 mb-3">Топ-5 самых быстрых</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Сидоров Петр Кириллович', dept: 'Юридический отдел', time: '0.8 дня' },
                    { name: 'Иванов Иван Иванович', dept: 'Финансовый отдел', time: '1.1 дня' },
                    { name: 'Абдыкалыков Темир Асанбекович', dept: 'Закупки', time: '1.3 дня' },
                    { name: 'Козлова Елена Владимировна', dept: 'Бухгалтерия', time: '1.5 дня' },
                    { name: 'Петрова Анна Сергеевна', dept: 'Юридический отдел', time: '1.8 дня' },
                  ].map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-900">{person.name}</p>
                          <p className="text-xs text-slate-600">{person.dept}</p>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-slate-900">{person.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top 5 Slowest */}
              <div>
                <h4 className="text-xs font-semibold text-slate-700 mb-3">Топ-5 самых медленных</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Смирнов Александр Петрович', dept: 'Юридический отдел', time: '5.2 дня' },
                    { name: 'Николаев Дмитрий Сергеевич', dept: 'Финансовый отдел', time: '4.8 дня' },
                    { name: 'Федорова Мария Ивановна', dept: 'Бухгалтерия', time: '4.5 дня' },
                    { name: 'Васильев Сергей Александрович', dept: 'Коммерческий отдел', time: '4.1 дня' },
                    { name: 'Михайлова Ольга Петровна', dept: 'Закупки', time: '3.9 дня' },
                  ].map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-900">{person.name}</p>
                          <p className="text-xs text-slate-600">{person.dept}</p>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-slate-900">{person.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Counterparties Tab */}
      {activeTab === 'counterparties' && (
        <>
          {/* Metrics for Counterparties */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {/* Metric 1 - Total */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <BusinessOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">187</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+3</span>
              </div>
              <p className="text-xs text-slate-600">Всего контрагентов</p>
            </Card>

            {/* Metric 2 - Active */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-green-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">125</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+7</span>
              </div>
              <p className="text-xs text-slate-600">Активных</p>
            </Card>

            {/* Metric 3 - Total Turnover */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <AttachMoneyOutlined sx={{ fontSize: 20 }} className="text-orange-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">124.5M</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+8%</span>
              </div>
              <p className="text-xs text-slate-600">Общий оборот (сом)</p>
            </Card>

            {/* Metric 4 - New This Month */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <TrendingUpOutlined sx={{ fontSize: 20 }} className="text-purple-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">18</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <span className="text-xs text-slate-600">за месяц</span>
              </div>
              <p className="text-xs text-slate-600">Новых за месяц</p>
            </Card>
          </div>

          {/* Geography & New Counterparties Dynamics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Geography Map */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                География контрагентов
              </h3>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-full h-48 bg-slate-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-300 mb-2">КЫРГЫЗСТАН</div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                        <span className="text-xs text-slate-600">1.12M • Бишкек</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                        <span className="text-xs text-slate-600">802K • Ош</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                        <span className="text-xs text-slate-600">3.12M • Джалал-Абад</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div>
                        <span className="text-xs text-slate-600">18.98M • Прочие</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                  <div>
                    <p className="text-xs text-slate-600">Бишкек</p>
                    <p className="text-xs font-semibold text-slate-900">57%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                  <div>
                    <p className="text-xs text-slate-600">Ош</p>
                    <p className="text-xs font-semibold text-slate-900">23%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div>
                  <div>
                    <p className="text-xs text-slate-600">Джалал-Абад</p>
                    <p className="text-xs font-semibold text-slate-900">12%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-300"></div>
                  <div>
                    <p className="text-xs text-slate-600">Прочие</p>
                    <p className="text-xs font-semibold text-slate-900">8%</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* New Counterparties Dynamics */}
            <Card className="p-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-900">
                  Динамика новых контрагентов
                </h3>
                <div className="flex space-x-1">
                  <button className="px-2 py-1 text-xs rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                    6 мес
                  </button>
                  <button className="px-2 py-1 text-xs rounded-lg bg-blue-600 text-white">
                    12 мес
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={[
                  { month: 'Янв', value: 8 },
                  { month: 'Фев', value: 12 },
                  { month: 'Мар', value: 15 },
                  { month: 'Апр', value: 18 },
                  { month: 'Май', value: 22 },
                  { month: 'Июн', value: 25 },
                  { month: 'Июл', value: 28 },
                  { month: 'Авг', value: 32 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Top 5 by Sum & Industry Distribution */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Top 5 by Sum */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-3">
                Топ-5 по суммам
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">№</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">КОНТРАГЕНТ</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ИНН</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-slate-600 uppercase">СУММА</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-slate-600 uppercase">ДОК.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {[
                      { name: 'Газпромнефть Кыргызстан', inn: '01234567890123', sum: '45.2M', docs: 87 },
                      { name: 'Лукойл Кыргызстан', inn: '01234567890456', sum: '32.8M', docs: 63 },
                      { name: 'Shell Kyrgyzstan', inn: '01234567890789', sum: '28.5M', docs: 45 },
                      { name: 'Роснефть', inn: '01234567890312', sum: '18.3M', docs: 38 },
                      { name: 'ТНК', inn: '01234567891123', sum: '12.7M', docs: 29 },
                    ].map((item, index) => (
                      <tr key={index} className="hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-2 text-sm">
                          <span className={`font-semibold ${index === 0 ? 'text-blue-600' : 'text-slate-600'}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-sm font-medium text-slate-900">{item.name}</td>
                        <td className="px-3 py-2 text-sm text-slate-600">{item.inn}</td>
                        <td className="px-3 py-2 text-sm text-right font-semibold text-slate-900">{item.sum} сом</td>
                        <td className="px-3 py-2 text-sm text-right text-slate-600">{item.docs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Industry Distribution */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Распределение по отраслям
              </h3>
              <div className="flex items-center justify-between">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Топливо', value: 65, color: '#3B82F6' },
                        { name: 'Транспорт', value: 20, color: '#94A3B8' },
                        { name: 'Услуги', value: 10, color: '#22C55E' },
                        { name: 'Прочие', value: 5, color: '#CBD5E1' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {[
                        { name: 'Топливо', value: 65, color: '#3B82F6' },
                        { name: 'Транспорт', value: 20, color: '#94A3B8' },
                        { name: 'Услуги', value: 10, color: '#22C55E' },
                        { name: 'Прочие', value: 5, color: '#CBD5E1' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col space-y-3 w-2/5">
                  {[
                    { name: 'Топливо', value: 65, color: '#3B82F6' },
                    { name: 'Транспорт', value: 20, color: '#94A3B8' },
                    { name: 'Услуги', value: 10, color: '#22C55E' },
                    { name: 'Прочие', value: 5, color: '#CBD5E1' },
                  ].map((entry, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-sm text-slate-700">{entry.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900">
                        {entry.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Active vs Inactive */}
          <Card className="p-3 mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Активные vs Неактивные контрагенты
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-xs font-medium text-slate-900">Активные</span>
                    <span className="text-xs text-slate-600 ml-2">• Контрагенты с оборотом</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-900">125 контрагентов</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-7">
                  <div className="h-7 rounded-full bg-blue-600 flex items-center justify-center" style={{ width: '67%' }}>
                    <span className="text-xs font-medium text-white">67%</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-xs font-medium text-slate-900">Неактивные</span>
                    <span className="text-xs text-red-600 ml-2">• Без договоров {'>'} 3 месяцев</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-900">62 контрагента</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-7">
                  <div className="h-7 rounded-full bg-slate-300 flex items-center justify-center" style={{ width: '33%' }}>
                    <span className="text-xs font-medium text-slate-700">33%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-3">
            <h3 className="text-base font-semibold text-slate-900 mb-3">
              Последняя активность
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">КОНТРАГЕНТ</th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ИНН</th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ПОСЛЕДНИЙ ДОГОВОР</th>
                    <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">СУММА</th>
                    <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600 uppercase">ДОКУМЕНТОВ ВСЕГО</th>
                    <th className="px-4 py-2 text-center text-xs font-semibold text-slate-600 uppercase">СТАТУС</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">Газпромнефть Кыргызстан</td>
                    <td className="px-4 py-2 text-sm text-slate-600">01234567890123</td>
                    <td className="px-4 py-2 text-sm text-slate-600">2 дня назад</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">2.8M сом</td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">87</td>
                    <td className="px-4 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Активен
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">Лукойл Кыргызстан</td>
                    <td className="px-4 py-2 text-sm text-slate-600">01234567890456</td>
                    <td className="px-4 py-2 text-sm text-slate-600">3 дня назад</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">1.5M сом</td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">63</td>
                    <td className="px-4 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Активен
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">Shell Kyrgyzstan</td>
                    <td className="px-4 py-2 text-sm text-slate-600">01234567890789</td>
                    <td className="px-4 py-2 text-sm text-slate-600">1 неделю назад</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">3.2M сом</td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">45</td>
                    <td className="px-4 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Активен
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">Роснефть</td>
                    <td className="px-4 py-2 text-sm text-slate-600">01234567890312</td>
                    <td className="px-4 py-2 text-sm text-slate-600">2 недели назад</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">980K сом</td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">38</td>
                    <td className="px-4 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Активен
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">ABC-Plaza</td>
                    <td className="px-4 py-2 text-sm text-slate-600">01234567891123</td>
                    <td className="px-4 py-2 text-sm text-slate-600">4 месяца назад</td>
                    <td className="px-4 py-2 text-sm text-right font-semibold text-slate-900">650K сом</td>
                    <td className="px-4 py-2 text-sm text-right text-slate-600">8</td>
                    <td className="px-4 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        Неактивен
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {/* Employees Tab */}
      {activeTab === 'employees' && (
        <>
          {/* Metrics for Employees */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {/* Metric 1 - Total Employees */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <PeopleOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">87</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+3</span>
              </div>
              <p className="text-xs text-slate-600">Всего сотрудников</p>
            </Card>

            {/* Metric 2 - Tasks Processed */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-green-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">1,247</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">+12%</span>
              </div>
              <p className="text-xs text-slate-600">Обработано задач</p>
            </Card>

            {/* Metric 3 - Average Response Time */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-orange-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">1.8 дня</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">-0.3 дня</span>
              </div>
              <p className="text-xs text-slate-600">Средний срок ответа</p>
            </Card>

            {/* Metric 4 - Overdue Tasks */}
            <Card className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <GavelOutlined sx={{ fontSize: 20 }} className="text-purple-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">23</div>
              <div className="flex items-center space-x-1 mb-0.5">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="text-red-500 transform rotate-180" />
                <span className="text-xs text-red-500 font-medium">+5</span>
              </div>
              <p className="text-xs text-slate-600">Просроченных задач</p>
            </Card>
          </div>

          {/* Department Load & Top Performers */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Department Load */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Загрузка отделов
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Финансовый', people: 18, load: 95, color: '#EF4444' },
                  { name: 'Юридический', people: 12, load: 89, color: '#F59E0B' },
                  { name: 'Коммерческий', people: 25, load: 95, color: '#EF4444' },
                  { name: 'Бухгалтерия', people: 18, load: 71, color: '#F59E0B' },
                  { name: 'Закупки', people: 10, load: 64, color: '#22C55E' },
                ].map((dept, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-slate-900">{dept.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-slate-600">{dept.people} человек</span>
                        <span className="text-xs font-semibold text-slate-900">{dept.load}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-6">
                      <div
                        className="h-6 rounded-full flex items-center justify-between px-2"
                        style={{
                          width: `${dept.load}%`,
                          backgroundColor: dept.color,
                        }}
                      >
                        <span className="text-xs font-medium text-white">{dept.people} человек</span>
                        <span className="text-xs font-medium text-white">{dept.load}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center space-x-4 mt-4 pt-3 border-t border-slate-200">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="text-xs text-slate-600">{'>90% Перегружено'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                  <span className="text-xs text-slate-600">70-90% Норма</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-xs text-slate-600">{'<70% Низкая'}</span>
                </div>
              </div>
            </Card>

            {/* Top 10 Productive */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-3">
                Топ-10 продуктивных
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">№</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ФИО</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase">ОТДЕЛ</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-slate-600 uppercase">ЗАДАЧ</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-slate-600 uppercase">ВРЕМЯ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {[
                      { name: 'Иванов И.И.', dept: 'Финансовый', tasks: 87, time: '1.2 дн' },
                      { name: 'Петрова А.С.', dept: 'Юридический', tasks: 76, time: '1.5 дн' },
                      { name: 'Сидоров П.К.', dept: 'Коммерческий', tasks: 65, time: '1.8 дн' },
                      { name: 'Козлова Е.В.', dept: 'Бухгалтерия', tasks: 54, time: '2.1 дн' },
                      { name: 'Абдыкалыков Т.А.', dept: 'Закупки', tasks: 48, time: '1.9 дн' },
                    ].map((person, index) => (
                      <tr key={index} className="hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-2 text-sm">
                          <span className={`font-semibold ${index === 0 ? 'text-blue-600' : 'text-slate-600'}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-sm font-medium text-slate-900">{person.name}</td>
                        <td className="px-3 py-2 text-sm text-slate-600">{person.dept}</td>
                        <td className="px-3 py-2 text-sm text-right font-semibold text-slate-900">{person.tasks}</td>
                        <td className="px-3 py-2 text-sm text-right text-slate-600">{person.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Task Distribution & Average Response Time */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Task Distribution */}
            <Card className="p-3">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Распределение задач
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">На 1 сотрудника</span>
                    <span className="text-sm font-semibold text-slate-900">14.3</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-blue-600 flex items-center justify-center" style={{ width: '50%' }}>
                      <span className="text-xs font-medium text-white">Среднее</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm font-medium text-slate-900">Перегруженные</span>
                      <span className="text-xs text-slate-600 ml-2">({'>25 задач'})</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">12</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-red-500 flex items-center justify-between px-3" style={{ width: '16%' }}>
                      <span className="text-xs font-medium text-white">16%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm font-medium text-slate-900">Оптимальная загрузка</span>
                      <span className="text-xs text-slate-600 ml-2">(10-20)</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">58</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-green-500 flex items-center justify-between px-3" style={{ width: '67%' }}>
                      <span className="text-xs font-medium text-white">58</span>
                      <span className="text-xs font-medium text-white">67%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm font-medium text-slate-900">Недогруженные</span>
                      <span className="text-xs text-slate-600 ml-2">({'<10 задач'})</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">17</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-7">
                    <div className="h-7 rounded-full bg-orange-500 flex items-center justify-between px-3" style={{ width: '20%' }}>
                      <span className="text-xs font-medium text-white">20%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Average Response Time Graph */}
            <Card className="p-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-900">
                  Среднее время ответа
                </h3>
                <div className="flex space-x-2">
                  <button className="px-2 py-1 text-xs rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                    По отделам
                  </button>
                  <button className="px-2 py-1 text-xs rounded-lg bg-blue-600 text-white">
                    По времени
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={[
                  { month: 'Янв', value: 2.1 },
                  { month: 'Фев', value: 2.0 },
                  { month: 'Мар', value: 1.9 },
                  { month: 'Апр', value: 1.95 },
                  { month: 'Май', value: 1.85 },
                  { month: 'Июн', value: 1.88 },
                  { month: 'Июл', value: 1.82 },
                  { month: 'Авг', value: 1.8 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Teams by Department */}
          <Card className="p-3">
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Команда по отделам
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'Финансовый отдел', abbr: 'ФО', people: 18, tasks: 267, load: 92, color: '#3B82F6', loadColor: '#EF4444' },
                { name: 'Юридический отдел', abbr: 'ЮО', people: 12, tasks: 189, load: 78, color: '#22C55E', loadColor: '#F59E0B' },
                { name: 'Коммерческий отдел', abbr: 'КО', people: 23, tasks: 456, load: 95, color: '#F59E0B', loadColor: '#EF4444' },
                { name: 'Бухгалтерия', abbr: 'БУ', people: 15, tasks: 198, load: 73, color: '#8B5CF6', loadColor: '#F59E0B' },
                { name: 'Закупки', abbr: 'ЗА', people: 10, tasks: 137, load: 68, color: '#EC4899', loadColor: '#22C55E' },
                { name: 'IT-отдел', abbr: 'ИТ', people: 9, tasks: 89, load: 63, color: '#6366F1', loadColor: '#22C55E' },
              ].map((team, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-3">
                  <div className="flex items-center space-x-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: team.color }}
                    >
                      {team.abbr}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">{team.name}</h4>
                      <p className="text-xs text-slate-600">{team.people} сотрудников</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-600 uppercase mb-0.5">ЗАДАЧ</p>
                      <p className="text-lg font-bold text-slate-900">{team.tasks}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 uppercase mb-0.5">ЗАГРУЗКА</p>
                      <p className="text-lg font-bold" style={{ color: team.loadColor }}>
                        {team.load}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </Layout>
  );
};
