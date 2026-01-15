import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Toast } from '../components/ui/Toast';
import { RouteModal } from '../components/features/RouteModal';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import LightbulbOutlined from '@mui/icons-material/LightbulbOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';

const mockDocuments = [
  { id: '2024-460', number: 'Договор №2024-460', company: 'Газпромнефть', amount: '2 450 000 сом', status: 'Черновик', date: '14.12.2024' },
  { id: '789', number: 'Счет №789', company: 'ТНК', amount: '450 000 сом', status: 'Черновик', date: '15.12.2024' },
  { id: '2345', number: 'ТТН №2345', company: 'Роснефть', amount: '890 000 сом', status: 'Черновик', date: '10.12.2024' },
];

const participants = [
  { name: 'Петрова А.С.', role: 'Финансовый директор', status: 'current' },
  { name: 'Сидоров П.К.', role: 'Коммерческий отдел', status: 'waiting' },
  { name: 'Иванов И.И.', role: 'Юридический директор', status: 'future' },
  { name: 'Козлова Е.В.', role: 'Генеральный директор', status: 'future' },
];

const allEmployees = [
  { id: 1, name: 'Петрова А.С.', role: 'Финансовый директор', department: 'Финансы' },
  { id: 2, name: 'Сидоров П.К.', role: 'Менеджер', department: 'Коммерческий отдел' },
  { id: 3, name: 'Иванов И.И.', role: 'Юрист', department: 'Юридический отдел' },
  { id: 4, name: 'Козлова Е.В.', role: 'Генеральный директор', department: 'Руководство' },
  { id: 5, name: 'Алиев А.М.', role: 'Бухгалтер', department: 'Бухгалтерия' },
  { id: 6, name: 'Смирнова О.В.', role: 'HR-менеджер', department: 'HR' },
  { id: 7, name: 'Токтосунов Б.К.', role: 'Инженер', department: 'Техническая служба' },
];

const signers = [
  { id: 1, name: 'Козлова Е.В.', role: 'Генеральный директор', hasEDS: true },
  { id: 2, name: 'Петрова А.С.', role: 'Финансовый директор', hasEDS: true },
  { id: 3, name: 'Иванов И.И.', role: 'Юридический директор', hasEDS: true },
  { id: 4, name: 'Алиев А.М.', role: 'Главный бухгалтер', hasEDS: false },
];

const executors = [
  { id: 1, name: 'Сидоров П.К.', role: 'Менеджер', department: 'Коммерческий отдел', workload: 3 },
  { id: 2, name: 'Алиев А.М.', role: 'Бухгалтер', department: 'Бухгалтерия', workload: 5 },
  { id: 3, name: 'Токтосунов Б.К.', role: 'Инженер', department: 'Техническая служба', workload: 2 },
  { id: 4, name: 'Смирнова О.В.', role: 'HR-менеджер', department: 'HR', workload: 1 },
  { id: 5, name: 'Джумабаев К.А.', role: 'Логист', department: 'Логистика', workload: 4 },
];

export const CreateTask: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'quick' | 'new'>('quick');
  const [taskType, setTaskType] = useState<'approval' | 'review' | 'sign' | 'execute'>('approval');
  const [priority, setPriority] = useState<'normal' | 'high' | 'urgent'>('high');
  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);
  const [approvalRoute, setApprovalRoute] = useState({
    templateName: 'Стандартный',
    stages: participants,
    totalDays: 8,
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [selectedDocumentId, setSelectedDocumentId] = useState('2024-460');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReviewers, setSelectedReviewers] = useState<number[]>([1, 2, 3]);
  const [selectedSigners, setSelectedSigners] = useState<number[]>([1]);
  const [signatureType, setSignatureType] = useState<'eds' | 'physical' | 'both'>('eds');
  const [signingOrder, setSigningOrder] = useState<'sequential' | 'parallel'>('sequential');
  const [mainExecutor, setMainExecutor] = useState<number | null>(1);
  const [coExecutors, setCoExecutors] = useState<number[]>([]);
  const [taskDescription, setTaskDescription] = useState('');
  const [requireReport, setRequireReport] = useState(true);

  const toggleReviewer = (id: number) => {
    setSelectedReviewers(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const toggleSigner = (id: number) => {
    setSelectedSigners(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const toggleCoExecutor = (id: number) => {
    if (id === mainExecutor) return; // Can't be co-executor if main executor
    setCoExecutors(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const selectMainExecutor = (id: number) => {
    setMainExecutor(id);
    setCoExecutors(prev => prev.filter(e => e !== id)); // Remove from co-executors if was there
  };

  const handleCreateTask = () => {
    const messages: Record<string, string> = {
      approval: 'Задача успешно отправлена на согласование!',
      review: 'Документ отправлен на ознакомление!',
      sign: 'Документ отправлен на подпись!',
      execute: 'Задача отправлена на исполнение!',
    };
    setToastMessage(messages[taskType]);
    setShowToast(true);
    setTimeout(() => navigate('/tasks'), 1500);
  };

  const getButtonText = () => {
    const texts: Record<string, string> = {
      approval: 'Отправить на согласование',
      review: 'Отправить на ознакомление',
      sign: 'Отправить на подпись',
      execute: 'Отправить на исполнение',
    };
    return texts[taskType];
  };

  const handleSaveDraft = () => {
    setToastMessage('Черновик успешно сохранён');
    setShowToast(true);
    setTimeout(() => navigate('/documents'), 1500);
  };

  const filteredDocuments = mockDocuments.filter(doc => {
    const query = searchQuery.toLowerCase();
    return doc.number.toLowerCase().includes(query) || doc.company.toLowerCase().includes(query);
  });

  const selectedDocument = mockDocuments.find(d => d.id === selectedDocumentId);

  return (
    <Layout
      title="Создать задачу"
      breadcrumbs={[
        { label: 'Мои задачи', href: '/tasks' },
        { label: 'Создать задачу' }
      ]}
      showBackButton
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          {/* Title */}
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Создать задачу</h1>

          {/* Tabs */}
          <div className="flex items-center space-x-2 mb-6">
            <button
              onClick={() => setActiveTab('quick')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'quick'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Быстрая задача
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'new'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Новая задача
            </button>
          </div>

          <div className="flex gap-8">
            {/* Main Content */}
            <div className="flex-1">
                {/* Task Type */}
                <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                    <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                    ТИП ЗАДАЧИ
                  </h3>
                  <div className="flex items-center space-x-2">
                    {[
                      { key: 'approval', label: 'Согласование' },
                      { key: 'review', label: 'Ознакомление' },
                      { key: 'sign', label: 'Подпись' },
                      { key: 'execute', label: 'Исполнение' },
                    ].map((type) => (
                      <button
                        key={type.key}
                        onClick={() => setTaskType(type.key as any)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          taskType === type.key
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Document Selection */}
                {activeTab === 'quick' && (
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <DescriptionOutlined sx={{ fontSize: 18 }} className="text-slate-700 mr-2" />
                      ВЫБОР ДОКУМЕНТА
                    </h3>
                    <Input
                      type="search"
                      placeholder="Поиск документа по названию или номеру"
                      icon={<SearchOutlined sx={{ fontSize: 16 }} />}
                      className="mb-3"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <p className="text-xs text-slate-500 mb-2">Или выберите из недавних:</p>
                    <div className="space-y-2">
                      {filteredDocuments.map((doc) => (
                        <div
                          key={doc.id}
                          onClick={() => setSelectedDocumentId(doc.id)}
                          className={`flex items-center p-3 rounded-xl cursor-pointer transition-colors ${
                            selectedDocumentId === doc.id
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <DescriptionOutlined
                            sx={{ fontSize: 18 }}
                            className={selectedDocumentId === doc.id ? 'text-white' : 'text-blue-600'}
                          />
                          <span className={`ml-2 text-sm font-medium ${selectedDocumentId === doc.id ? 'text-white' : 'text-slate-900'}`}>
                            {doc.number}
                          </span>
                          <span className={`ml-2 text-sm ${selectedDocumentId === doc.id ? 'text-blue-100' : 'text-slate-500'}`}>
                            • {doc.company} • {doc.amount} • {doc.status} • {doc.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* New Task - Basic Info */}
                {activeTab === 'new' && (
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                      ОСНОВНАЯ ИНФОРМАЦИЯ
                    </h3>

                    {/* Номер документа */}
                    <div className="mb-4">
                      <Input
                        label="Номер документа"
                        placeholder="№2024-"
                      />
                    </div>

                    {/* Название документа */}
                    <div className="mb-4">
                      <Input
                        label="Название документа"
                        placeholder="Введите название..."
                      />
                    </div>

                    {/* Дата документа */}
                    <div className="mb-4">
                      <Input
                        label="Дата документа"
                        defaultValue="12/15/2024"
                        iconRight={<CalendarTodayOutlined sx={{ fontSize: 18 }} />}
                      />
                    </div>

                    {/* Контрагент */}
                    <div className="mb-4">
                      <Select label="Контрагент" defaultValue="">
                        <option value="">Выберите контрагента...</option>
                        <option value="gazprom">Газпромнефть</option>
                        <option value="tnk">ТНК</option>
                        <option value="rosneft">Роснефть</option>
                        <option value="lukoil">Лукойл</option>
                      </Select>
                    </div>

                    {/* Сумма */}
                    <div>
                      <label className="text-xs text-slate-500 mb-1.5 block">Сумма (необязательно)</label>
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="0.00" />
                        <Select defaultValue="kgs">
                          <option value="kgs">KGS (сом)</option>
                          <option value="usd">USD</option>
                          <option value="eur">EUR</option>
                          <option value="rub">RUB</option>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Route Section - depends on task type */}
                {taskType === 'review' ? (
                  /* Review List for "Ознакомление" */
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                      СПИСОК ОЗНАКОМЛЕНИЯ
                    </h3>
                    <div className="bg-blue-50 rounded-xl px-4 py-3 mb-4 flex items-center">
                      <span className="w-5 h-5 bg-blue-600 rounded-full inline-flex items-center justify-center mr-2 shrink-0">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        Выбрано {selectedReviewers.length} сотрудников для ознакомления
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs text-slate-500">Выберите сотрудников:</p>
                      <button
                        onClick={() => {
                          if (selectedReviewers.length === allEmployees.length) {
                            setSelectedReviewers([]);
                          } else {
                            setSelectedReviewers(allEmployees.map(e => e.id));
                          }
                        }}
                        className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {selectedReviewers.length === allEmployees.length ? 'Снять все' : 'Выбрать всех'}
                      </button>
                    </div>
                    <div className="space-y-1 mb-3 max-h-[280px] overflow-y-auto">
                      {allEmployees.map((employee) => (
                        <label
                          key={employee.id}
                          className={`flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                            selectedReviewers.includes(employee.id)
                              ? 'bg-blue-50 border border-blue-500'
                              : 'bg-white border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedReviewers.includes(employee.id)}
                            onChange={() => toggleReviewer(employee.id)}
                            className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300 mr-1.5"
                          />
                          <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center mr-1.5 flex-shrink-0">
                            <span className="text-[9px] font-semibold text-slate-600">
                              {employee.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-900 truncate">{employee.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{employee.role} • {employee.department}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 italic">
                      Все выбранные сотрудники получат уведомление одновременно
                    </p>
                  </div>
                ) : taskType === 'sign' ? (
                  /* Signers for "Подпись" */
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                      ПОДПИСАНТЫ
                    </h3>
                    <div className="bg-blue-50 rounded-xl px-4 py-3 mb-4 flex items-center">
                      <span className="w-5 h-5 bg-blue-600 rounded-full inline-flex items-center justify-center mr-2 shrink-0">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        Выбрано {selectedSigners.length} подписант{selectedSigners.length === 1 ? '' : selectedSigners.length < 5 ? 'а' : 'ов'}
                      </span>
                    </div>

                    {/* Signature Type */}
                    <p className="text-xs text-slate-500 mb-2">Тип подписи:</p>
                    <div className="flex items-center space-x-2 mb-4">
                      {[
                        { key: 'eds', label: 'ЭЦП' },
                        { key: 'physical', label: 'Физическая' },
                        { key: 'both', label: 'ЭЦП + Физическая' },
                      ].map((type) => (
                        <button
                          key={type.key}
                          onClick={() => setSignatureType(type.key as any)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            signatureType === type.key
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>

                    {/* Signing Order */}
                    <p className="text-xs text-slate-500 mb-2">Порядок подписания:</p>
                    <div className="flex items-center space-x-2 mb-4">
                      <button
                        onClick={() => setSigningOrder('sequential')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          signingOrder === 'sequential'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Последовательно
                      </button>
                      <button
                        onClick={() => setSigningOrder('parallel')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          signingOrder === 'parallel'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Параллельно
                      </button>
                    </div>

                    {/* Signers List */}
                    <p className="text-xs text-slate-500 mb-1.5">Выберите подписантов:</p>
                    <div className="space-y-1 mb-3">
                      {signers.map((signer, index) => (
                        <label
                          key={signer.id}
                          className={`flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                            selectedSigners.includes(signer.id)
                              ? 'bg-blue-50 border border-blue-500'
                              : 'bg-white border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedSigners.includes(signer.id)}
                            onChange={() => toggleSigner(signer.id)}
                            className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300 mr-1.5"
                          />
                          {signingOrder === 'sequential' && selectedSigners.includes(signer.id) && (
                            <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold mr-1.5 flex-shrink-0">
                              {selectedSigners.indexOf(signer.id) + 1}
                            </div>
                          )}
                          {(signingOrder === 'parallel' || !selectedSigners.includes(signer.id)) && (
                            <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center mr-1.5 flex-shrink-0">
                              <span className="text-[9px] font-semibold text-slate-600">
                                {signer.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-900 truncate">{signer.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{signer.role}</p>
                          </div>
                          {signer.hasEDS && (
                            <span className="px-1 py-0.5 text-[9px] font-medium text-blue-600 bg-blue-100 rounded">
                              ЭЦП
                            </span>
                          )}
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 italic">
                      {signingOrder === 'sequential'
                        ? 'Подписанты получат документ последовательно в указанном порядке'
                        : 'Все подписанты получат документ одновременно'}
                    </p>
                  </div>
                ) : taskType === 'execute' ? (
                  /* Executors for "Исполнение" */
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                      ИСПОЛНИТЕЛИ
                    </h3>
                    <div className="bg-blue-50 rounded-xl px-4 py-3 mb-4 flex items-center">
                      <span className="w-5 h-5 bg-blue-600 rounded-full inline-flex items-center justify-center mr-2 shrink-0">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        {mainExecutor ? `Ответственный: ${executors.find(e => e.id === mainExecutor)?.name}` : 'Выберите ответственного'}
                        {coExecutors.length > 0 && ` + ${coExecutors.length} соисполнител${coExecutors.length === 1 ? 'ь' : coExecutors.length < 5 ? 'я' : 'ей'}`}
                      </span>
                    </div>

                    {/* Task Description */}
                    <p className="text-xs text-slate-500 mb-2">Описание задания:</p>
                    <textarea
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                      placeholder="Опишите, что необходимо сделать..."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none bg-white mb-4"
                      rows={3}
                    />

                    {/* Main Executor */}
                    <p className="text-xs text-slate-500 mb-1.5">Ответственный исполнитель:</p>
                    <div className="space-y-1 mb-3">
                      {executors.map((executor) => (
                        <label
                          key={executor.id}
                          className={`flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                            mainExecutor === executor.id
                              ? 'bg-blue-50 border border-blue-500'
                              : 'bg-white border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="mainExecutor"
                            checked={mainExecutor === executor.id}
                            onChange={() => selectMainExecutor(executor.id)}
                            className="w-3.5 h-3.5 text-blue-600 border-slate-300 mr-1.5"
                          />
                          <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center mr-1.5 flex-shrink-0">
                            <span className="text-[9px] font-semibold text-slate-600">
                              {executor.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-900 truncate">{executor.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{executor.role} • {executor.department}</p>
                          </div>
                          <span className={`px-1 py-0.5 text-[9px] font-medium rounded ml-1.5 ${
                            executor.workload <= 2 ? 'bg-green-100 text-green-600' :
                            executor.workload <= 4 ? 'bg-yellow-100 text-yellow-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {executor.workload} задач
                          </span>
                        </label>
                      ))}
                    </div>

                    {/* Co-Executors */}
                    <p className="text-xs text-slate-500 mb-1.5">Соисполнители (необязательно):</p>
                    <div className="space-y-1 mb-3">
                      {executors.filter(e => e.id !== mainExecutor).map((executor) => (
                        <label
                          key={executor.id}
                          className={`flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                            coExecutors.includes(executor.id)
                              ? 'bg-blue-50 border border-blue-500'
                              : 'bg-white border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={coExecutors.includes(executor.id)}
                            onChange={() => toggleCoExecutor(executor.id)}
                            className="w-3.5 h-3.5 rounded text-blue-600 border-slate-300 mr-1.5"
                          />
                          <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center mr-1.5 flex-shrink-0">
                            <span className="text-[9px] font-semibold text-slate-600">
                              {executor.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-900 truncate">{executor.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{executor.department}</p>
                          </div>
                        </label>
                      ))}
                    </div>

                    {/* Options */}
                    <div className="space-y-3">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={requireReport}
                          onChange={(e) => setRequireReport(e.target.checked)}
                          className="w-4 h-4 rounded text-blue-600 border-slate-300"
                        />
                        <span className="text-sm text-slate-700">Требуется отчёт о выполнении</span>
                      </label>
                    </div>
                  </div>
                ) : (
                  /* Approval Route */
                  <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                      МАРШРУТ СОГЛАСОВАНИЯ
                    </h3>
                    <div className="bg-blue-50 rounded-xl px-4 py-3 mb-4 flex items-center">
                      <span className="w-5 h-5 bg-blue-600 rounded-full inline-flex items-center justify-center mr-2 shrink-0">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        Выбран: {approvalRoute.templateName} ({approvalRoute.stages.length} этапа)
                      </span>
                    </div>
                    <div className="space-y-3 mb-4">
                      {approvalRoute.stages.map((stage, index) => (
                        <div key={index} className="flex items-center p-4 bg-white border border-slate-200 rounded-xl">
                          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">{stage.role}</p>
                            <p className="text-sm font-bold text-slate-900">{stage.name || stage.person}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setIsRouteModalOpen(true)}
                      className="w-full py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center"
                    >
                      <EditOutlined sx={{ fontSize: 16 }} className="mr-2" />
                      Изменить маршрут
                    </button>
                  </div>
                )}

                {/* Priority and Deadline */}
                <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                    <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                    СРОКИ И ПРИОРИТЕТ
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">Приоритет</p>
                  <div className="flex items-center space-x-2 mb-4">
                    {[
                      { key: 'normal', label: 'Обычный' },
                      { key: 'high', label: 'Высокий' },
                      { key: 'urgent', label: 'Срочный' },
                    ].map((p) => (
                      <button
                        key={p.key}
                        onClick={() => setPriority(p.key as any)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          priority === p.key
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mb-2">Срок выполнения</p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <Input
                      defaultValue="12/16/2024"
                      iconRight={<CalendarTodayOutlined sx={{ fontSize: 18 }} />}
                    />
                    <Input
                      defaultValue="06:00 PM"
                      iconRight={<AccessTimeOutlined sx={{ fontSize: 18 }} />}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mb-2">Дополнительно:</p>
                  <div className="space-y-3">
                    <div>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600 border-slate-300" />
                        <span className="text-sm text-slate-700">Автоэскалация при просрочке</span>
                      </label>
                      <div className="flex items-center ml-6 mt-1">
                        <span className="text-xs text-slate-500">через</span>
                        <input type="number" defaultValue={2} className="w-12 px-2 py-1 border border-slate-200 rounded-lg text-sm mx-2 bg-white text-center" />
                        <span className="text-xs text-slate-500">дня</span>
                      </div>
                    </div>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600 border-slate-300" />
                      <span className="text-sm text-slate-700">Уведомления согласующим</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-slate-300" />
                      <span className="text-sm text-slate-700">Параллельное согласование</span>
                    </label>
                  </div>
                </div>

                {/* Comment */}
                <div className="mb-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                    <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                    КОММЕНТАРИЙ (НЕОБЯЗАТЕЛЬНО)
                  </h3>
                  <textarea
                    placeholder="Добавьте пояснение для согласующих..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none bg-white mb-4"
                    rows={3}
                  />
                  {/* AI Hint */}
                  <div className="bg-blue-600 rounded-xl p-4 flex items-start space-x-3">
                    <LightbulbOutlined sx={{ fontSize: 20 }} className="text-white flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">AI-подсказка:</p>
                      <p className="text-xs text-blue-100">
                        Похожий договор №2023-789 содержал дополнительное условие о поставках. Учтено ли это?
                      </p>
                    </div>
                  </div>
                </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => navigate('/tasks')}
                  className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Назад
                </button>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleSaveDraft}
                    className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Сохранить черновик
                  </button>
                  <button
                    onClick={handleCreateTask}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {getButtonText()}
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Panel */}
            <div className="w-72 flex-shrink-0">
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 sticky top-6">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
                  Предпросмотр
                </h3>

                {/* Document Info */}
                <div className="mb-4">
                  <a href="#" className="text-base font-bold text-blue-600 hover:underline block mb-1">
                    {selectedDocument?.number || 'Документ'}
                  </a>
                  <p className="text-xs text-slate-600">
                    {selectedDocument?.company} • {selectedDocument?.amount}
                  </p>
                </div>

                {/* Route/Reviewers/Signers - depends on task type */}
                {taskType === 'review' ? (
                  <>
                    <p className="text-xs text-slate-500 mb-3">Список ознакомления:</p>
                    <div className="space-y-2 mb-4">
                      {allEmployees
                        .filter(e => selectedReviewers.includes(e.id))
                        .map((employee) => (
                          <div key={employee.id} className="flex items-center">
                            <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                              <span className="text-[10px] font-semibold text-blue-600">
                                {employee.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-slate-900">{employee.name}</p>
                              <p className="text-[10px] text-slate-500">{employee.department}</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </>
                ) : taskType === 'sign' ? (
                  <>
                    <p className="text-xs text-slate-500 mb-3">Подписанты:</p>
                    <div className="space-y-2 mb-4">
                      {signers
                        .filter(s => selectedSigners.includes(s.id))
                        .map((signer, index) => (
                          <div key={signer.id} className="flex items-center">
                            {signingOrder === 'sequential' ? (
                              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center mr-2 flex-shrink-0">
                                <span className="text-[10px] font-bold text-white">{index + 1}</span>
                              </div>
                            ) : (
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                <span className="text-[10px] font-semibold text-blue-600">
                                  {signer.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-slate-900">{signer.name}</p>
                              <p className="text-[10px] text-slate-500">{signer.role}</p>
                            </div>
                            {signer.hasEDS && (
                              <span className="text-[8px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">ЭЦП</span>
                            )}
                          </div>
                        ))}
                    </div>
                    <div className="text-[10px] text-slate-500 mb-2">
                      <span className="font-medium">Тип:</span> {signatureType === 'eds' ? 'ЭЦП' : signatureType === 'physical' ? 'Физическая' : 'ЭЦП + Физическая'}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      <span className="font-medium">Порядок:</span> {signingOrder === 'sequential' ? 'Последовательно' : 'Параллельно'}
                    </div>
                  </>
                ) : taskType === 'execute' ? (
                  <>
                    <p className="text-xs text-slate-500 mb-3">Исполнители:</p>
                    <div className="space-y-2 mb-4">
                      {/* Main Executor */}
                      {mainExecutor && (
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center mr-2 flex-shrink-0">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-900">
                              {executors.find(e => e.id === mainExecutor)?.name}
                            </p>
                            <p className="text-[10px] text-slate-500">Ответственный</p>
                          </div>
                        </div>
                      )}
                      {/* Co-Executors */}
                      {coExecutors.map(id => {
                        const executor = executors.find(e => e.id === id);
                        return executor ? (
                          <div key={id} className="flex items-center">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                              <span className="text-[10px] font-semibold text-blue-600">
                                {executor.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-slate-900">{executor.name}</p>
                              <p className="text-[10px] text-slate-500">Соисполнитель</p>
                            </div>
                          </div>
                        ) : null;
                      })}
                    </div>
                    {taskDescription && (
                      <div className="text-[10px] text-slate-500 mb-2">
                        <span className="font-medium">Задание:</span> {taskDescription.slice(0, 50)}{taskDescription.length > 50 ? '...' : ''}
                      </div>
                    )}
                    <div className="text-[10px] text-slate-500">
                      <span className="font-medium">Отчёт:</span> {requireReport ? 'Требуется' : 'Не требуется'}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-slate-500 mb-3">Маршрут согласования:</p>
                    <div className="space-y-3 mb-4">
                      {approvalRoute.stages.map((stage, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-xs font-semibold text-blue-600">{index + 1}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-900">{stage.name || stage.person}</p>
                            <p className="text-[10px] text-slate-500">{stage.role}</p>
                          </div>
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            index === 0 ? 'bg-orange-500' :
                            index === 1 ? 'bg-blue-500' : 'bg-slate-300'
                          }`}></div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Priority */}
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-500 mb-2">Приоритет и сроки:</p>
                  <span className={`inline-block px-3 py-1 text-xs font-semibold text-white rounded-full mb-2 ${
                    priority === 'urgent' ? 'bg-red-500' :
                    priority === 'high' ? 'bg-orange-500' :
                    'bg-slate-400'
                  }`}>
                    ● {priority === 'urgent' ? 'Срочный' : priority === 'high' ? 'Высокий' : 'Обычный'} приоритет
                  </span>
                  <p className="text-xs text-slate-600 mb-1">
                    Срок: <span className="font-semibold text-slate-900">16.12.2024, 18:00</span>
                  </p>
                  <p className="text-xs text-slate-600">
                    Автоэскалация: <span className="font-semibold text-slate-900">через 2 дня</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Route Modal */}
      <RouteModal
        isOpen={isRouteModalOpen}
        onClose={() => setIsRouteModalOpen(false)}
        onApply={(routeData) => {
          setApprovalRoute(routeData);
          setToastMessage(`Маршрут "${routeData.templateName}" применён`);
          setIsRouteModalOpen(false);
          setShowToast(true);
        }}
      />

      {/* Toast */}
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
