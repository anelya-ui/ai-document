import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '../components/ui/Table';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import ReportProblemOutlined from '@mui/icons-material/ReportProblemOutlined';
import ViewListOutlined from '@mui/icons-material/ViewListOutlined';
import GridViewOutlined from '@mui/icons-material/GridViewOutlined';
import ViewModuleOutlined from '@mui/icons-material/ViewModuleOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import CheckOutlined from '@mui/icons-material/CheckOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import ArchiveOutlined from '@mui/icons-material/ArchiveOutlined';
import { Toast } from '../components/ui/Toast';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import ReceiptOutlined from '@mui/icons-material/ReceiptOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import AssignmentTurnedInOutlined from '@mui/icons-material/AssignmentTurnedInOutlined';
import { documents } from '../data/documents';

const tabs = [
  { id: 'all', label: 'Все документы' },
  { id: 'approval', label: 'На моем согласовании' },
  { id: 'drafts', label: 'Черновики' },
  { id: 'archive', label: 'Архив' },
];

const viewModes = [
  { id: 'list', icon: ViewListOutlined },
  { id: 'grid', icon: GridViewOutlined },
  { id: 'table', icon: ViewModuleOutlined },
];

export const Documents: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('list');
  const [docs, setDocs] = useState(documents);
  const [draggedDoc, setDraggedDoc] = useState<any>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  const getStatusBadge = (status: string, progress?: string) => {
    switch (status) {
      case 'Согласовано':
        return <Badge variant="success">Согласовано</Badge>;
      case 'На согласовании':
        return <Badge variant="warning">На согласовании {progress && `(${progress})`}</Badge>;
      case 'Просрочено':
        return <Badge variant="error">Просрочено</Badge>;
      case 'Черновик':
        return <Badge variant="draft">Черновик</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Договор':
        return (
          <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white">
            <DescriptionOutlined sx={{ fontSize: 20 }} />
          </div>
        );
      case 'Счёт':
        return (
          <div className="w-10 h-10 rounded-lg bg-yellow-500 flex items-center justify-center text-white">
            <ReceiptOutlined sx={{ fontSize: 20 }} />
          </div>
        );
      case 'Накладная':
        return (
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
            <AssignmentOutlined sx={{ fontSize: 20 }} />
          </div>
        );
      case 'Акт':
        return (
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white">
            <AssignmentTurnedInOutlined sx={{ fontSize: 20 }} />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-lg bg-slate-500 flex items-center justify-center text-white">
            <DescriptionOutlined sx={{ fontSize: 20 }} />
          </div>
        );
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('ru-RU').format(amount);
  };

  // Selection handlers
  const handleSelectDoc = (docId: string) => {
    setSelectedDocs(prev =>
      prev.includes(docId)
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const handleSelectAll = () => {
    if (selectedDocs.length === filteredDocs.length) {
      setSelectedDocs([]);
    } else {
      setSelectedDocs(filteredDocs.map(doc => doc.id));
    }
  };

  const clearSelection = () => {
    setSelectedDocs([]);
  };

  // Bulk actions
  const handleBulkExport = () => {
    setToast({ message: `Экспорт ${selectedDocs.length} документов начат`, type: 'info' });
    clearSelection();
  };

  const handleBulkDelete = () => {
    setDocs(prev => prev.filter(doc => !selectedDocs.includes(doc.id)));
    setToast({ message: `${selectedDocs.length} документов удалено`, type: 'success' });
    clearSelection();
  };

  const handleBulkArchive = () => {
    setDocs(prev => prev.map(doc =>
      selectedDocs.includes(doc.id)
        ? { ...doc, status: 'Согласовано' as const }
        : doc
    ));
    setToast({ message: `${selectedDocs.length} документов отправлено в архив`, type: 'success' });
    clearSelection();
  };

  const handleBulkApprove = () => {
    setDocs(prev => prev.map(doc =>
      selectedDocs.includes(doc.id)
        ? { ...doc, status: 'Согласовано' as const }
        : doc
    ));
    setToast({ message: `${selectedDocs.length} документов согласовано`, type: 'success' });
    clearSelection();
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, doc: any) => {
    setDraggedDoc(doc);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', doc.id);
  };

  const handleCardClick = (e: React.MouseEvent, docId: string) => {
    // Предотвращаем навигацию если был drag
    if (draggedDoc) return;

    // Предотвращаем навигацию если клик по интерактивным элементам
    const target = e.target as HTMLElement;
    if (target.closest('a') || target.closest('button')) {
      return;
    }

    navigate(`/documents/${docId}`, { state: { from: 'documents', fromLabel: 'Документы', fromPath: '/documents' } });
  };

  // Filter documents based on active tab and search query
  const filteredDocs = docs.filter(doc => {
    // First, filter by tab
    let matchesTab = true;
    switch (activeTab) {
      case 'all':
        matchesTab = true;
        break;
      case 'approval':
        matchesTab = doc.status === 'На согласовании';
        break;
      case 'drafts':
        matchesTab = doc.status === 'Черновик';
        break;
      case 'archive':
        matchesTab = doc.status === 'Согласовано';
        break;
      default:
        matchesTab = true;
    }

    if (!matchesTab) return false;

    // Then, filter by search query
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      doc.number.toLowerCase().includes(query) ||
      doc.title.toLowerCase().includes(query) ||
      doc.counterparty.toLowerCase().includes(query) ||
      doc.type.toLowerCase().includes(query)
    );
  });

  const handleDragOver = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    if (draggedDoc && draggedDoc.status !== newStatus) {
      setDocs(prevDocs =>
        prevDocs.map(doc =>
          doc.id === draggedDoc.id
            ? { ...doc, status: newStatus as typeof doc.status }
            : doc
        )
      );
    }
    setDraggedDoc(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggedDoc(null);
    setDragOverColumn(null);
  };

  return (
    <Layout
      title="Документы"
      subtitle="Управление всеми документами компании"
      showAddButton={true}
      addButtonText="Добавить документ"
      onAddClick={() => navigate('/documents/create')}
    >
      {/* Search */}
      <div className="mb-6">
        <Input
          type="search"
          placeholder="Поиск по названию, номеру, контрагенту..."
          icon={<SearchOutlined sx={{ fontSize: 18 }} />}
          className="w-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Bulk Actions Panel */}
      {selectedDocs.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-blue-900">
              Выбрано: {selectedDocs.length} документов
            </span>
            <button
              onClick={clearSelection}
              className="text-sm text-blue-600 hover:text-blue-800 underline"
            >
              Снять выделение
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleBulkApprove}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              <CheckOutlined sx={{ fontSize: 16 }} />
              <span>Согласовать</span>
            </button>
            <button
              onClick={handleBulkExport}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <FileDownloadOutlined sx={{ fontSize: 16 }} />
              <span>Экспорт</span>
            </button>
            <button
              onClick={handleBulkArchive}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              <ArchiveOutlined sx={{ fontSize: 16 }} />
              <span>В архив</span>
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
            >
              <DeleteOutlined sx={{ fontSize: 16 }} />
              <span>Удалить</span>
            </button>
          </div>
        </div>
      )}

      {/* Warning Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center">
        <ReportProblemOutlined sx={{ fontSize: 20 }} className="text-red-600 mr-3 flex-shrink-0" />
        <span className="text-sm text-red-800 font-medium">
          2 документа просрочены и требуют внимания
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <Card>
          <p className="text-sm text-slate-600 mb-1">Всего документов</p>
          <p className="text-3xl font-bold text-slate-900 mb-2">1,847</p>
          <p className="text-sm text-green-600 font-medium">↑ +45 за неделю</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600 mb-1">На согласовании</p>
          <p className="text-3xl font-bold text-orange-500 mb-2">24</p>
          <p className="text-sm text-slate-600">8 ожидают вас</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600 mb-1">Согласовано сегодня</p>
          <p className="text-3xl font-bold text-slate-900 mb-2">15</p>
          <p className="text-sm text-green-600 font-medium">↑ +3 к вчерашнему</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600 mb-1">Просрочено</p>
          <p className="text-3xl font-bold text-red-500 mb-2">2</p>
          <p className="text-sm text-red-600 font-medium">⚠️ Срочно!</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${
                  activeTab === tab.id
                    ? 'bg-primary-light text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* View Switcher */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-600 mr-2">Вид:</span>
          {viewModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`
                  p-2 rounded-lg transition-all
                  ${
                    viewMode === mode.id
                      ? 'bg-primary-light text-white'
                      : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                  }
                `}
              >
                <Icon sx={{ fontSize: 18 }} />
              </button>
            );
          })}
        </div>
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{filteredDocs.length}</span> документов найдено
        </p>
      </div>

      {/* Documents View */}
      {viewMode === 'table' ? (
        /* Kanban View */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {/* Черновик */}
          <div
            className={`flex-shrink-0 w-80 p-4 rounded-lg transition-colors bg-slate-50/50 ${
              dragOverColumn === 'Черновик' ? 'bg-slate-100 ring-2 ring-slate-400' : ''
            }`}
            onDragOver={(e) => handleDragOver(e, 'Черновик')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'Черновик')}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-slate-400"></div>
                <h3 className="font-semibold text-slate-900">Черновик</h3>
                <span className="text-sm text-slate-500">{docs.filter(d => d.status === 'Черновик').length}</span>
              </div>
            </div>
            <div className="space-y-3 min-h-[200px]">
              {filteredDocs.filter(d => d.status === 'Черновик').map((doc) => (
                <Card
                  key={doc.id}
                  className={`hover:shadow-md transition-all cursor-pointer ${
                    draggedDoc?.id === doc.id ? 'opacity-50 scale-95' : ''
                  }`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, doc)}
                  onDragEnd={handleDragEnd}
                  onClick={(e) => handleCardClick(e, doc.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="draft">{doc.type}</Badge>
                    <Badge variant="default">Новый</Badge>
                  </div>
                  <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-base block mb-2">
                    {doc.number}
                  </Link>
                  <h4 className="text-slate-900 font-medium mb-3 text-sm line-clamp-2">
                    {doc.title}
                  </h4>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {doc.counterparty}
                    </div>
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {doc.date}
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-lg mb-3">
                    {formatAmount(doc.amount)} {doc.currency}
                  </div>
                  <Avatar initials={doc.assignee.initials} size="sm" />
                </Card>
              ))}
            </div>
          </div>

          {/* На согласовании */}
          <div
            className={`flex-shrink-0 w-80 p-4 rounded-lg transition-colors bg-orange-50/50 ${
              dragOverColumn === 'На согласовании' ? 'bg-orange-100 ring-2 ring-orange-400' : ''
            }`}
            onDragOver={(e) => handleDragOver(e, 'На согласовании')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'На согласовании')}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <h3 className="font-semibold text-slate-900">На согласовании</h3>
                <span className="text-sm text-slate-500">{docs.filter(d => d.status === 'На согласовании').length}</span>
              </div>
            </div>
            <div className="space-y-3 min-h-[200px]">
              {filteredDocs.filter(d => d.status === 'На согласовании').map((doc) => (
                <Card
                  key={doc.id}
                  className={`hover:shadow-md transition-all cursor-pointer ${
                    draggedDoc?.id === doc.id ? 'opacity-50 scale-95' : ''
                  }`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, doc)}
                  onDragEnd={handleDragEnd}
                  onClick={(e) => handleCardClick(e, doc.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="info">{doc.type}</Badge>
                    <Badge variant="warning">Высокий</Badge>
                  </div>
                  <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-base block mb-2">
                    {doc.number}
                  </Link>
                  <h4 className="text-slate-900 font-medium mb-3 text-sm line-clamp-2">
                    {doc.title}
                  </h4>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {doc.counterparty}
                    </div>
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {doc.date}
                    </div>
                    <div className="flex items-center text-xs text-orange-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Этап {doc.progress}
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-lg mb-3">
                    {formatAmount(doc.amount)} {doc.currency}
                  </div>
                  <Avatar initials={doc.assignee.initials} size="sm" />
                </Card>
              ))}
            </div>
          </div>

          {/* Согласовано */}
          <div
            className={`flex-shrink-0 w-80 p-4 rounded-lg transition-colors bg-green-50/50 ${
              dragOverColumn === 'Согласовано' ? 'bg-green-100 ring-2 ring-green-400' : ''
            }`}
            onDragOver={(e) => handleDragOver(e, 'Согласовано')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'Согласовано')}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <h3 className="font-semibold text-slate-900">Согласовано</h3>
                <span className="text-sm text-slate-500">{docs.filter(d => d.status === 'Согласовано').length}</span>
              </div>
            </div>
            <div className="space-y-3 min-h-[200px]">
              {filteredDocs.filter(d => d.status === 'Согласовано').map((doc) => (
                <Card
                  key={doc.id}
                  className={`hover:shadow-md transition-all cursor-pointer ${
                    draggedDoc?.id === doc.id ? 'opacity-50 scale-95' : ''
                  }`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, doc)}
                  onDragEnd={handleDragEnd}
                  onClick={(e) => handleCardClick(e, doc.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="success">{doc.type}</Badge>
                    <Badge variant="default">Новый</Badge>
                  </div>
                  <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-base block mb-2">
                    {doc.number}
                  </Link>
                  <h4 className="text-slate-900 font-medium mb-3 text-sm line-clamp-2">
                    {doc.title}
                  </h4>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {doc.counterparty}
                    </div>
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {doc.date}
                    </div>
                    <div className="flex items-center text-xs text-green-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Подписано
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-lg mb-3">
                    {formatAmount(doc.amount)} {doc.currency}
                  </div>
                  <Avatar initials={doc.assignee.initials} size="sm" />
                </Card>
              ))}
            </div>
          </div>

          {/* Отклонено / Просрочено */}
          <div
            className={`flex-shrink-0 w-80 p-4 rounded-lg transition-colors bg-red-50/50 ${
              dragOverColumn === 'Просрочено' ? 'bg-red-100 ring-2 ring-red-400' : ''
            }`}
            onDragOver={(e) => handleDragOver(e, 'Просрочено')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'Просрочено')}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <h3 className="font-semibold text-slate-900">Отклонено / Просрочено</h3>
                <span className="text-sm text-slate-500">{docs.filter(d => d.status === 'Просрочено').length}</span>
              </div>
            </div>
            <div className="space-y-3 min-h-[200px]">
              {filteredDocs.filter(d => d.status === 'Просрочено').map((doc) => (
                <Card
                  key={doc.id}
                  className={`hover:shadow-md transition-all cursor-pointer border-l-4 border-l-red-500 ${
                    draggedDoc?.id === doc.id ? 'opacity-50 scale-95' : ''
                  }`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, doc)}
                  onDragEnd={handleDragEnd}
                  onClick={(e) => handleCardClick(e, doc.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="error">{doc.type}</Badge>
                    <Badge variant="error">Высокий</Badge>
                  </div>
                  <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-base block mb-2">
                    {doc.number}
                  </Link>
                  <h4 className="text-slate-900 font-medium mb-3 text-sm line-clamp-2">
                    {doc.title}
                  </h4>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {doc.counterparty}
                    </div>
                    <div className="flex items-center text-xs text-slate-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {doc.date}
                    </div>
                    <div className="flex items-center text-xs text-red-600">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Просрочено на 3 дня
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-lg mb-3">
                    {formatAmount(doc.amount)} {doc.currency}
                  </div>
                  <Avatar initials={doc.assignee.initials} size="sm" />
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <>
          <div className="grid grid-cols-3 gap-6 mb-6">
            {filteredDocs.slice(0, 9).map((doc) => (
              <Card
                key={doc.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={(e) => handleCardClick(e, doc.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getTypeIcon(doc.type)}
                    <div>
                      <div className="text-sm text-slate-600">{doc.type}</div>
                      <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-lg">
                        {doc.number}
                      </Link>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600">
                    <VisibilityOutlined sx={{ fontSize: 16 }} />
                  </button>
                </div>

                <h3 className="text-slate-900 font-medium mb-2 line-clamp-2 min-h-[3rem]">
                  {doc.title}
                </h3>

                <div className="text-sm text-slate-600 mb-4 truncate">
                  {doc.counterparty}
                </div>

                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Сумма</div>
                    <div className="text-lg font-bold text-slate-900">
                      {formatAmount(doc.amount)} {doc.currency}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Дата</div>
                    <div className="text-sm text-slate-600">{doc.date}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Avatar initials={doc.assignee.initials} size="sm" />
                    <span className="text-sm text-slate-600 truncate max-w-[120px]">{doc.assignee.name}</span>
                  </div>
                  <div>
                    {getStatusBadge(doc.status, doc.progress)}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Показано 1-{Math.min(9, filteredDocs.length)} из {filteredDocs.length} документов
            </div>
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="sm" className="px-3">
                ←
              </Button>
              <Button variant="primary" size="sm" className="px-3">
                1
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                2
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                3
              </Button>
              <span className="px-2 text-slate-600">...</span>
              <Button variant="outline" size="sm" className="px-3">
                206
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                →
              </Button>
            </div>
          </div>
        </>
      ) : (
        /* List View */
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <Table>
            <TableHeader>
              <TableHead className="w-12">
                <input
                  type="checkbox"
                  className="rounded"
                  checked={selectedDocs.length === filteredDocs.length && filteredDocs.length > 0}
                  onChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>ТИП</TableHead>
              <TableHead>НОМЕР</TableHead>
              <TableHead>НАЗВАНИЕ / ПРЕДМЕТ</TableHead>
              <TableHead>КОНТРАГЕНТ</TableHead>
              <TableHead>СУММА</TableHead>
              <TableHead>ДАТА</TableHead>
              <TableHead>СТАТУС</TableHead>
              <TableHead>СОГЛАСУЮЩИЙ</TableHead>
              <TableHead className="w-12"> </TableHead>
            </TableHeader>
            <TableBody>
              {filteredDocs.slice(0, 10).map((doc) => (
                <TableRow
                  key={doc.id}
                  className="cursor-pointer hover:bg-slate-50"
                  onClick={(e) => handleCardClick(e, doc.id)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={selectedDocs.includes(doc.id)}
                      onChange={() => handleSelectDoc(doc.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(doc.type)}
                      <span className="text-sm">{doc.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Link to={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-700 font-medium">
                      {doc.number}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate">{doc.title}</div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate">{doc.counterparty}</div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatAmount(doc.amount)} {doc.currency}
                  </TableCell>
                  <TableCell className="text-slate-600">{doc.date}</TableCell>
                  <TableCell>{getStatusBadge(doc.status, doc.progress)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Avatar initials={doc.assignee.initials} size="sm" />
                      <span className="text-sm truncate max-w-[100px]">{doc.assignee.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <button className="text-slate-400 hover:text-slate-600">
                      <VisibilityOutlined sx={{ fontSize: 16 }} />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Показано 1-{Math.min(10, filteredDocs.length)} из {filteredDocs.length} документов
            </div>
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="sm" className="px-3">
                ←
              </Button>
              <Button variant="primary" size="sm" className="px-3">
                1
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                2
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                3
              </Button>
              <span className="px-2 text-slate-600">...</span>
              <Button variant="outline" size="sm" className="px-3">
                185
              </Button>
              <Button variant="outline" size="sm" className="px-3">
                →
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast notification */}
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
