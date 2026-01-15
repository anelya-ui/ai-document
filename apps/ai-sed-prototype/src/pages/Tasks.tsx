import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import GetAppOutlined from '@mui/icons-material/GetAppOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined';
import ViewListOutlined from '@mui/icons-material/ViewListOutlined';
import GridViewOutlined from '@mui/icons-material/GridViewOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import CircleOutlined from '@mui/icons-material/CircleOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import ReceiptOutlined from '@mui/icons-material/ReceiptOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import CancelOutlined from '@mui/icons-material/CancelOutlined';
import { detailedTasks } from '../data/detailedTasks';
import type { DetailedTask } from '../data/detailedTasks';
import { EfficiencyCard } from '../components/features/EfficiencyCard';

type ViewMode = 'list' | 'grid' | 'calendar';
type FilterTab = 'all' | 'urgent' | 'today' | 'thisWeek' | 'overdue';

export const Tasks: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [draggedTask, setDraggedTask] = useState<DetailedTask | null>(null);
  const [tasks, setTasks] = useState(detailedTasks);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal states
  const [modalType, setModalType] = useState<'approve' | 'reject' | null>(null);
  const [selectedTask, setSelectedTask] = useState<DetailedTask | null>(null);
  const [comment, setComment] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const openModal = (type: 'approve' | 'reject', task: DetailedTask) => {
    setModalType(type);
    setSelectedTask(task);
    setComment('');
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedTask(null);
    setComment('');
  };

  const handleApprove = () => {
    if (selectedTask) {
      setTasks(tasks.filter(t => t.id !== selectedTask.id));
      setToast({ message: `Документ ${selectedTask.documentNumber} успешно согласован`, type: 'success' });
      closeModal();
    }
  };

  const handleReject = () => {
    if (selectedTask) {
      setTasks(tasks.filter(t => t.id !== selectedTask.id));
      setToast({ message: `Документ ${selectedTask.documentNumber} отклонён`, type: 'error' });
      closeModal();
    }
  };

  // Drag and Drop handlers
  const handleDragStart = (task: DetailedTask) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (column: 'urgent' | 'today' | 'waiting' | 'thisWeek') => {
    if (draggedTask) {
      setTasks(tasks.map(t =>
        t.id === draggedTask.id ? { ...t, kanbanColumn: column } : t
      ));
      setDraggedTask(null);
    }
  };

  // Фильтрация задач по табу и поисковому запросу
  const filteredTasks = tasks.filter((task) => {
    // Filter by active tab
    let passesTabFilter = false;
    switch (activeTab) {
      case 'urgent':
        passesTabFilter = task.status === 'urgent';
        break;
      case 'overdue':
        passesTabFilter = task.status === 'overdue';
        break;
      case 'today':
        passesTabFilter = task.status === 'today';
        break;
      case 'thisWeek':
        passesTabFilter = task.status === 'today' || task.status === 'normal';
        break;
      case 'all':
      default:
        passesTabFilter = true;
        break;
    }

    // Filter by search query
    let passesSearchFilter = true;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      passesSearchFilter = (
        task.documentNumber.toLowerCase().includes(query) ||
        task.documentTitle.toLowerCase().includes(query) ||
        task.counterparty.toLowerCase().includes(query) ||
        task.documentType.toLowerCase().includes(query)
      );
    }

    return passesTabFilter && passesSearchFilter;
  });

  const getStatusBadge = (status: string, size: 'xs' | 'sm' | 'md' = 'md') => {
    switch (status) {
      case 'urgent':
        return <Badge variant="error" size={size}>СРОЧНО</Badge>;
      case 'overdue':
        return <Badge variant="error" size={size}>ПРОСРОЧЕНО</Badge>;
      case 'today':
        return <Badge variant="warning" size={size}>СЕГОДНЯ</Badge>;
      default:
        return null;
    }
  };

  const getDocTypeBadge = (type: string, size: 'xs' | 'sm' | 'md' = 'md') => {
    return <Badge variant="info" size={size}>{type}</Badge>;
  };

  const getDocTypeIcon = (type: string) => {
    switch (type) {
      case 'Договор':
        return <DescriptionOutlined sx={{ fontSize: 20 }} className="text-blue-600" />;
      case 'Счёт':
        return <ReceiptOutlined sx={{ fontSize: 20 }} className="text-green-600" />;
      case 'Акт':
        return <AssignmentOutlined sx={{ fontSize: 20 }} className="text-purple-600" />;
      case 'ТТН':
        return <LocalShippingOutlined sx={{ fontSize: 20 }} className="text-orange-600" />;
      default:
        return <DescriptionOutlined sx={{ fontSize: 20 }} className="text-slate-600" />;
    }
  };

  // Группировка задач по датам для календаря
  const groupTasksByDate = () => {
    const overdue = filteredTasks.filter(t => t.status === 'overdue');
    const today = filteredTasks.filter(t => t.status === 'today');
    const tomorrow = filteredTasks.filter(t => t.status === 'normal' && t.date === '13.12.2024');
    const thisWeek = filteredTasks.filter(t => t.status === 'normal' && t.date !== '13.12.2024');

    return { overdue, today, tomorrow, thisWeek };
  };

  // Группировка задач по колонкам для канбана
  const kanbanColumns = {
    urgent: filteredTasks.filter(t => t.kanbanColumn === 'urgent'),
    today: filteredTasks.filter(t => t.kanbanColumn === 'today'),
    waiting: filteredTasks.filter(t => t.kanbanColumn === 'waiting'),
    thisWeek: filteredTasks.filter(t => t.kanbanColumn === 'thisWeek'),
  };

  const renderKanbanCard = (task: DetailedTask) => (
    <div
      key={task.id}
      draggable
      onDragStart={() => handleDragStart(task)}
      className="bg-white rounded-lg p-3 mb-2 shadow-sm hover:shadow-md transition-shadow cursor-move border border-slate-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1">
          {getDocTypeBadge(task.documentType, 'xs')}
          {task.status === 'urgent' || task.status === 'overdue' ? (
            <Badge variant="error" size="xs">СРОЧНО</Badge>
          ) : null}
        </div>
      </div>

      {/* Document Number */}
      <Link
        to={`/documents/${task.id}`}
        className="text-sm font-semibold text-blue-600 hover:text-blue-700 block mb-1"
      >
        {task.documentNumber}
      </Link>

      {/* Document Title */}
      <p className="text-xs text-slate-900 mb-2">{task.documentTitle}</p>

      {/* Counterparty & Initiator */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[10px] text-slate-500">КОНТРАГЕНТ</p>
          <p className="text-xs text-slate-900">{task.counterparty}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500">ИНИЦИАТОР</p>
          <p className="text-xs text-slate-900">{task.initiator}</p>
        </div>
      </div>

      {/* Amount */}
      {task.amount > 0 && (
        <p className="text-base font-bold text-blue-600 mb-2">
          {new Intl.NumberFormat('ru-RU').format(task.amount)} {task.currency}
        </p>
      )}

      {/* Stage */}
      <div className="mb-2 text-[10px] text-slate-600">
        <p>{task.stage}</p>
      </div>

      {/* Warning */}
      {task.warning && (
        <div className={`rounded px-2 py-1 mb-2 text-[10px] ${
          task.status === 'urgent' || task.status === 'overdue'
            ? 'bg-red-50 text-red-800'
            : 'bg-orange-50 text-orange-800'
        }`}>
          {task.warning}
        </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-2 gap-1.5">
        <Button variant="success" size="sm" className="!text-[10px] !py-1 !px-2" onClick={() => openModal('approve', task)}>
          <CheckCircleOutlined sx={{ fontSize: 12 }} className="mr-0.5" />
          Согласовать
        </Button>
        <Button variant="error" size="sm" className="!text-[10px] !py-1 !px-2" onClick={() => openModal('reject', task)}>
          Отклонить
        </Button>
      </div>
    </div>
  );

  const renderCalendarTask = (task: DetailedTask) => (
    <div
      key={task.id}
      className="flex items-center py-4 border-b border-slate-200 last:border-b-0 hover:bg-slate-50 transition-colors"
    >
      {/* Time/Date Column */}
      <div className="w-24 flex-shrink-0 text-center">
        {task.daysOverdue ? (
          <div>
            <p className="text-2xl font-bold text-red-600">-{task.daysOverdue}</p>
            <p className="text-xs text-red-600">дня</p>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold text-slate-900">18:00</p>
            <p className="text-xs text-slate-500">4 часа</p>
          </div>
        )}
      </div>

      {/* Document Icon */}
      <div className="w-12 flex-shrink-0 flex items-center justify-center">
        {getDocTypeIcon(task.documentType)}
      </div>

      {/* Document Info */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/documents/${task.id}`}
          className="text-base font-semibold text-blue-600 hover:text-blue-700 block mb-1"
        >
          {task.documentNumber}
        </Link>
        <p className="text-sm text-slate-900 mb-1">{task.documentTitle}</p>
        <p className="text-xs text-slate-600">
          {task.documentType} • {task.counterparty}
        </p>
      </div>

      {/* Amount */}
      {task.amount > 0 && (
        <div className="w-40 flex-shrink-0 text-right mr-4">
          <p className="text-lg font-bold text-slate-900">
            {new Intl.NumberFormat('ru-RU').format(task.amount)} {task.currency}
          </p>
        </div>
      )}

      {/* Stage */}
      <div className="w-32 flex-shrink-0 mr-4">
        <Badge variant="warning">
          {task.stage.split('.')[0]}
        </Badge>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2 flex-shrink-0">
        <button className="w-8 h-8 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded transition-colors">
          <CheckCircleOutlined sx={{ fontSize: 18 }} />
        </button>
        <button className="w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded transition-colors">
          <ErrorOutlineOutlined sx={{ fontSize: 18 }} />
        </button>
      </div>
    </div>
  );

  const dateGroups = groupTasksByDate();

  return (
    <Layout
      title="Мои задачи"
      subtitle="В одном окне все задачи и действия"
      showAddButton={true}
      addButtonText="Создать задачу"
      onAddClick={() => navigate('/tasks/create')}
    >
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <Card className="!p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 mb-1">Требует согласования</p>
          <p className="text-3xl font-bold text-slate-900 mb-1">5</p>
          <p className="text-sm text-red-600 font-medium">● 2 срочных</p>
        </Card>
        <Card className="!p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 mb-1">Ожидают согласования</p>
          <p className="text-3xl font-bold text-slate-900 mb-1">3</p>
          <p className="text-sm text-orange-600 font-medium">● 1 скоро истечет</p>
        </Card>
        <Card className="!p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 mb-1">Завершено за неделю</p>
          <p className="text-3xl font-bold text-slate-900 mb-1">12</p>
          <p className="text-sm text-green-600 font-medium">↑ +4 vs прошлая</p>
        </Card>
        <Card className="!p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 mb-1">Просрочено</p>
          <p className="text-3xl font-bold text-slate-900 mb-1">1</p>
          <p className="text-sm text-red-600 font-medium">▲ Требует действий</p>
        </Card>
      </div>

      {/* Efficiency Card */}
      <div className="mb-4">
        <EfficiencyCard />
      </div>

      {/* Filters - скрыты в режиме канбан доски */}
      {viewMode !== 'grid' && (
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Все задачи ({detailedTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('urgent')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                activeTab === 'urgent'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              Срочные ({detailedTasks.filter(t => t.status === 'urgent').length})
            </button>
            <button
              onClick={() => setActiveTab('today')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'today'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Сегодня ({detailedTasks.filter(t => t.status === 'today').length})
            </button>
            <button
              onClick={() => setActiveTab('thisWeek')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'thisWeek'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              На этой неделе ({detailedTasks.filter(t => t.status === 'today' || t.status === 'normal').length})
            </button>
            <button
              onClick={() => setActiveTab('overdue')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                activeTab === 'overdue'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              Просроченные ({detailedTasks.filter(t => t.status === 'overdue').length})
            </button>
          </div>
        </div>
      )}

      {/* View Switcher */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-600 mr-2">Вид:</span>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}
          >
            <ViewListOutlined sx={{ fontSize: 18 }} />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}
          >
            <GridViewOutlined sx={{ fontSize: 18 }} />
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'calendar'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}
          >
            <CalendarTodayOutlined sx={{ fontSize: 18 }} />
          </button>
        </div>
        <p className="text-sm text-slate-600">
          {viewMode === 'grid' ? tasks.length : filteredTasks.length} {filteredTasks.length === 1 ? 'задача' : filteredTasks.length < 5 ? 'задачи' : 'задач'} • в работе
        </p>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-4 gap-4">
          {/* Column 1: Срочные */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('urgent')}
            className="bg-red-50/50 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Срочные
              </h3>
              <span className="text-lg font-bold text-red-600">{kanbanColumns.urgent.length}</span>
            </div>
            <div className="space-y-3">
              {kanbanColumns.urgent.map(task => renderKanbanCard(task))}
            </div>
          </div>

          {/* Column 2: Сегодня */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('today')}
            className="bg-blue-50/50 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Сегодня
              </h3>
              <span className="text-lg font-bold text-blue-600">{kanbanColumns.today.length}</span>
            </div>
            <div className="space-y-3">
              {kanbanColumns.today.map(task => renderKanbanCard(task))}
            </div>
          </div>

          {/* Column 3: Ожидаю */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('waiting')}
            className="bg-orange-50/50 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                Ожидаю
              </h3>
              <span className="text-lg font-bold text-orange-600">{kanbanColumns.waiting.length}</span>
            </div>
            <div className="space-y-3">
              {kanbanColumns.waiting.map(task => renderKanbanCard(task))}
            </div>
          </div>

          {/* Column 4: Эта неделя */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop('thisWeek')}
            className="bg-slate-50/50 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center">
                <span className="w-2 h-2 bg-slate-500 rounded-full mr-2"></span>
                Эта неделя
              </h3>
              <span className="text-lg font-bold text-slate-600">{kanbanColumns.thisWeek.length}</span>
            </div>
            <div className="space-y-3">
              {kanbanColumns.thisWeek.map(task => renderKanbanCard(task))}
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-slate-600">Нет задач в этой категории</p>
            </div>
          </Card>
        ) : (
          filteredTasks.map((task) => (
            <Card key={task.id} padding={false} className="overflow-hidden">
            <div className="flex">
              {/* Status Bar - only for urgent/overdue */}
              {(task.status === 'urgent' || task.status === 'overdue') && (
                <div className="w-1 flex-shrink-0 bg-red-500" />
              )}

              <div className="flex-1 px-6 py-5">
                {/* Main Row */}
                <div className="flex items-start gap-10">
                  {/* Left: Document Info */}
                  <div className="w-72 flex-shrink-0">
                    {/* Badges */}
                    <div className="flex items-center space-x-2 mb-2">
                      {getStatusBadge(task.status, 'sm')}
                      {getDocTypeBadge(task.documentType, 'sm')}
                    </div>
                    {/* Title */}
                    <Link
                      to={`/documents/${task.id}`}
                      className="text-lg font-semibold text-blue-600 hover:text-blue-700 block"
                    >
                      {task.documentNumber}
                    </Link>
                    <p className="text-sm text-slate-700">{task.documentTitle}</p>
                  </div>

                  {/* Center: Details Grid 2x2 */}
                  <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm flex-1">
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">Контрагент</span>
                      <span className="text-slate-900 font-medium">{task.counterparty}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">Сумма</span>
                      <span className="text-lg font-bold text-blue-600">
                        {new Intl.NumberFormat('ru-RU').format(task.amount)} {task.currency}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">Инициатор</span>
                      <span className="text-slate-900">{task.initiator}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">Дата</span>
                      <span className="text-slate-900">{task.date}</span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button variant="success" size="sm" className="!py-2 !px-4 !text-sm" onClick={() => openModal('approve', task)}>
                      <CheckCircleOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                      Согласовать
                    </Button>
                    <Button variant="error" size="sm" className="!py-2 !px-4 !text-sm" onClick={() => openModal('reject', task)}>
                      Отклонить
                    </Button>
                    <Button variant="primary" size="sm" className="!py-2 !px-4 !text-sm" onClick={() => navigate(`/documents/${task.id}`)}>
                      <OpenInNewOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                      Открыть
                    </Button>
                  </div>
                </div>

                {/* Bottom Row: Status & Warning */}
                <div className="flex items-center gap-6 mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center text-sm text-slate-600">
                    <span className="text-orange-500 mr-2">
                      <CircleOutlined sx={{ fontSize: 10 }} />
                    </span>
                    <span className="text-xs text-slate-400 mr-1.5">Статус:</span>
                    <span className="text-sm text-slate-700">{task.stage}</span>
                  </div>
                  {task.warning && (
                    <div className="flex items-center text-sm text-red-600">
                      <ErrorOutlineOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                      <span>{task.warning}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            </Card>
          ))
        )}
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="space-y-6">
          {/* Overdue Section */}
          {dateGroups.overdue.length > 0 && (
            <Card className="border-2 border-red-200">
              <div className="bg-red-50 px-4 py-3 rounded-t-lg -mt-6 -mx-6 mb-4 border-b border-red-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <WarningAmberOutlined sx={{ fontSize: 20 }} className="text-red-600" />
                    <h3 className="text-base font-bold text-red-900">Просрочено</h3>
                    <p className="text-sm text-red-700">Требует немедленного действия</p>
                  </div>
                  <Badge variant="error">{dateGroups.overdue.length} задача</Badge>
                </div>
              </div>
              <div>
                {dateGroups.overdue.map(task => renderCalendarTask(task))}
              </div>
            </Card>
          )}

          {/* Today Section */}
          {dateGroups.today.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex flex-col items-center justify-center text-white">
                    <p className="text-lg font-bold leading-none">15</p>
                    <p className="text-xs">ДЕК</p>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Сегодня, 15 декабря</h3>
                    <p className="text-sm text-slate-600">Воскресенье</p>
                  </div>
                </div>
                <Badge variant="info">{dateGroups.today.length} задачи</Badge>
              </div>
              <div>
                {dateGroups.today.map(task => renderCalendarTask(task))}
              </div>
            </Card>
          )}

          {/* Tomorrow Section */}
          {dateGroups.tomorrow.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-700">
                    <p className="text-lg font-bold leading-none">16</p>
                    <p className="text-xs">ДЕК</p>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Завтра, 16 декабря</h3>
                    <p className="text-sm text-slate-600">Понедельник</p>
                  </div>
                </div>
                <Badge variant="info">{dateGroups.tomorrow.length} задачи</Badge>
              </div>
              <div>
                {dateGroups.tomorrow.map(task => renderCalendarTask(task))}
              </div>
            </Card>
          )}

          {/* This Week Section */}
          {dateGroups.thisWeek.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                    <CalendarTodayOutlined sx={{ fontSize: 24 }} className="text-slate-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Эта неделя</h3>
                    <p className="text-sm text-slate-600">17-21 декабря</p>
                  </div>
                </div>
                <Badge variant="info">{dateGroups.thisWeek.length} задачи</Badge>
              </div>
              <div>
                {dateGroups.thisWeek.map(task => renderCalendarTask(task))}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Approve Modal */}
      <Modal
        isOpen={modalType === 'approve'}
        onClose={closeModal}
        title="Согласование документа"
        icon={<CheckCircleOutlined sx={{ fontSize: 24 }} />}
        maxWidth="sm"
      >
        {selectedTask && (
          <div>
            {/* Document Info */}
            <div className="bg-slate-50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="info" size="sm">{selectedTask.documentType}</Badge>
                <span className="text-sm text-slate-500">{selectedTask.date}</span>
              </div>
              <p className="text-lg font-semibold text-blue-600 mb-1">{selectedTask.documentNumber}</p>
              <p className="text-sm text-slate-700 mb-2">{selectedTask.documentTitle}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Контрагент: <span className="text-slate-900">{selectedTask.counterparty}</span></span>
                <span className="font-bold text-blue-600">{new Intl.NumberFormat('ru-RU').format(selectedTask.amount)} {selectedTask.currency}</span>
              </div>
            </div>

            {/* Comment */}
            <div className="mb-4">
              <label className="text-sm text-slate-600 mb-2 block">Комментарий (необязательно)</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Добавьте комментарий к согласованию..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none"
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3">
              <Button variant="outline" onClick={closeModal}>
                Отмена
              </Button>
              <Button variant="success" onClick={handleApprove}>
                <CheckCircleOutlined sx={{ fontSize: 18 }} className="mr-2" />
                Согласовать
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Reject Modal */}
      <Modal
        isOpen={modalType === 'reject'}
        onClose={closeModal}
        title="Отклонение документа"
        icon={<CancelOutlined sx={{ fontSize: 24, color: '#DC2626' }} />}
        maxWidth="sm"
      >
        {selectedTask && (
          <div>
            {/* Document Info */}
            <div className="bg-red-50 rounded-xl p-4 mb-4 border border-red-200">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="info" size="sm">{selectedTask.documentType}</Badge>
                <span className="text-sm text-slate-500">{selectedTask.date}</span>
              </div>
              <p className="text-lg font-semibold text-slate-900 mb-1">{selectedTask.documentNumber}</p>
              <p className="text-sm text-slate-700 mb-2">{selectedTask.documentTitle}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Контрагент: <span className="text-slate-900">{selectedTask.counterparty}</span></span>
                <span className="font-bold text-slate-900">{new Intl.NumberFormat('ru-RU').format(selectedTask.amount)} {selectedTask.currency}</span>
              </div>
            </div>

            {/* Reason */}
            <div className="mb-4">
              <label className="text-sm text-slate-600 mb-2 block">Причина отклонения <span className="text-red-500">*</span></label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Укажите причину отклонения документа..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none"
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3">
              <Button variant="outline" onClick={closeModal}>
                Отмена
              </Button>
              <Button variant="error" onClick={handleReject} disabled={!comment.trim()}>
                <CancelOutlined sx={{ fontSize: 18 }} className="mr-2" />
                Отклонить
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </Layout>
  );
};
