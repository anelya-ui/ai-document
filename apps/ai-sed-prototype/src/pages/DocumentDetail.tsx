import React, { useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import PrintOutlined from '@mui/icons-material/PrintOutlined';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import AttachFileOutlined from '@mui/icons-material/AttachFileOutlined';
import AlternateEmailOutlined from '@mui/icons-material/AlternateEmailOutlined';
import ThumbUpOutlined from '@mui/icons-material/ThumbUpOutlined';
import ReplyOutlined from '@mui/icons-material/ReplyOutlined';
import LinkOutlined from '@mui/icons-material/LinkOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import ChatBubbleOutlineOutlined from '@mui/icons-material/ChatBubbleOutlineOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import LightbulbOutlined from '@mui/icons-material/LightbulbOutlined';
import CommentOutlined from '@mui/icons-material/CommentOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import CloudUploadOutlined from '@mui/icons-material/CloudUploadOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import CancelOutlined from '@mui/icons-material/CancelOutlined';
import CalculateOutlined from '@mui/icons-material/CalculateOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import ChevronRightOutlined from '@mui/icons-material/ChevronRightOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import CompareArrowsOutlined from '@mui/icons-material/CompareArrowsOutlined';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined';
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined';
import FormatQuoteOutlined from '@mui/icons-material/FormatQuoteOutlined';
import { ApprovalModal } from '../components/features/ApprovalModal';
import type { ApprovalData } from '../components/features/ApprovalModal';
import { RejectionModal } from '../components/features/RejectionModal';
import type { RejectionData } from '../components/features/RejectionModal';
import { Toast } from '../components/ui/Toast';
import { documents } from '../data/documents';

export const DocumentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as { from?: string; fromLabel?: string; fromPath?: string } | null;
  const doc = documents.find(d => d.id === id);

  const [activeTab, setActiveTab] = useState('document');
  const [comment, setComment] = useState('');
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [isRejectionModalOpen, setIsRejectionModalOpen] = useState(false);
  const [documentStatus, setDocumentStatus] = useState(doc?.status || 'На согласовании');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('Документ успешно согласован!');

  // AI Assistant modals
  const [showCheckErrorsModal, setShowCheckErrorsModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showSimilarDocsModal, setShowSimilarDocsModal] = useState(false);
  const [showSuggestionsModal, setShowSuggestionsModal] = useState(false);
  const [showVatModal, setShowVatModal] = useState(false);
  const [appliedSuggestions, setAppliedSuggestions] = useState<number[]>([]);

  const handleApprove = (data: ApprovalData) => {
    console.log('Approval data:', data);
    // Здесь можно добавить логику отправки данных на сервер

    // Меняем статус документа
    setDocumentStatus('Согласовано');

    // Показываем toast
    setToastMessage('Документ успешно согласован!');
    setShowToast(true);
  };

  const handleReject = (data: RejectionData) => {
    console.log('Rejection data:', data);
    // Здесь можно добавить логику отправки данных на сервер

    // Меняем статус документа
    setDocumentStatus('Отклонено');

    // Показываем toast
    setToastMessage('Документ отклонен');
    setShowToast(true);
  };

  if (!doc) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-slate-600">Документ не найден</p>
        </div>
      </Layout>
    );
  }

  const getStatusBadge = (status: string, progress?: string) => {
    switch (status) {
      case 'Согласовано':
        return <Badge variant="success">Согласовано</Badge>;
      case 'На согласовании':
        return <Badge variant="warning">На согласовании {progress && `(${progress} этапа)`}</Badge>;
      case 'Просрочено':
        return <Badge variant="error">Просрочено</Badge>;
      case 'Черновик':
        return <Badge variant="draft">Черновик</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const breadcrumbs = [
    { label: locationState?.fromLabel || 'Документы', href: locationState?.fromPath || '/documents' },
    { label: doc.number }
  ];

  return (
    <Layout
      title={doc.number}
      breadcrumbs={breadcrumbs}
      showBackButton
    >
      {/* Status and Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {getStatusBadge(documentStatus, doc.progress)}
          <span className="text-sm text-slate-600">12 декабря 2025, 14:23</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <DownloadOutlined sx={{ fontSize: 16 }} className="mr-2" />
            Экспорт
          </Button>
          <Button variant="outline" size="sm">
            <PrintOutlined sx={{ fontSize: 16 }} className="mr-2" />
            Печать
          </Button>
        </div>
      </div>

      {/* AI Подсказка */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start">
        <AutoAwesomeOutlined sx={{ fontSize: 20 }} className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-900">
          AI обнаружил похожий договор №2023-789. Средний срок согласования: 3.2 дня
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Основная информация */}
          <Card>
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <AssignmentOutlined sx={{ fontSize: 20 }} className="text-slate-900 mr-2" />
              Основная информация
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">ТИП ДОКУМЕНТА</p>
                <p className="text-sm font-medium text-slate-900">{doc.type}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">НОМЕР</p>
                <p className="text-sm font-medium text-slate-900">{doc.number}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ДАТА ДОКУМЕНТА</p>
                <p className="text-sm font-medium text-slate-900">{doc.date}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ВАЛЮТА</p>
                <p className="text-sm font-medium text-slate-900">KGS (сом)</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">СУММА В НАЦД</p>
                <p className="text-xl font-bold text-blue-600">{new Intl.NumberFormat('ru-RU').format(doc.amount)} {doc.currency}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">НДС 20%</p>
                <p className="text-sm font-medium text-slate-900">{new Intl.NumberFormat('ru-RU').format(Math.round(doc.amount * 0.167))} сом</p>
              </div>
            </div>
          </Card>

          {/* Контрагент */}
          <Card>
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <BusinessOutlined sx={{ fontSize: 20 }} className="mr-2" />
              Контрагент
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">НАИМЕНОВАНИЕ</p>
                <p className="text-sm font-medium text-slate-900">{doc.counterparty}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ИНН</p>
                <p className="text-sm font-medium text-slate-900">01234567890123</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ЮРИДИЧЕСКИЙ АДРЕС</p>
                <p className="text-sm font-medium text-slate-900">г. Бишкек, ул. Чуй 265</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ТЕЛЕФОН</p>
                <p className="text-sm font-medium text-slate-900">+996 555 123 456</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">КОНТАКТНОЕ ЛИЦО</p>
                <p className="text-sm font-medium text-slate-900">Алиев Асан Маратович</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">EMAIL</p>
                <p className="text-sm font-medium text-slate-900">a.ALiev@gazprom.kg</p>
              </div>
            </div>
          </Card>

          {/* Предмет договора */}
          <Card>
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <DescriptionOutlined sx={{ fontSize: 20 }} className="mr-2" />
              Предмет договора
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">НАЗВАНИЕ</p>
                <p className="text-sm font-medium text-slate-900">{doc.title}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">ОПИСАНИЕ</p>
                <p className="text-sm text-slate-700">Поставка дизельного топлива и бензина АИ-95 для нужд сети АЗС "Партнер Нефть" на 2025 год</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">СРОК ДЕЙСТВИЯ ДОГОВОРА</p>
                  <p className="text-sm font-medium text-slate-900">01.01.2025 - 31.12.2025</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">УСЛОВИЯ ОПЛАТЫ</p>
                  <p className="text-sm font-medium text-slate-900">Предоплата 60%, остальное 21 день</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">УСЛОВИЯ ПОСТАВКИ</p>
                <p className="text-sm font-medium text-slate-900">FCA склад Бишкек</p>
              </div>
            </div>
          </Card>

          {/* Tabs Container */}
          <Card padding={false}>
            {/* Tabs Navigation */}
            <div className="flex border-b border-slate-200 px-6">
              <button
                onClick={() => setActiveTab('document')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === 'document'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <DescriptionOutlined sx={{ fontSize: 16 }} />
                Документ
              </button>
              <button
                onClick={() => setActiveTab('approval')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === 'approval'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <CheckCircleOutlined sx={{ fontSize: 16 }} />
                Согласование
              </button>
              <button
                onClick={() => setActiveTab('comments')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === 'comments'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <ChatBubbleOutlineOutlined sx={{ fontSize: 16 }} />
                Комментарии
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs">3</span>
              </button>
              <button
                onClick={() => setActiveTab('related')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === 'related'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <LinkOutlined sx={{ fontSize: 16 }} />
                Связанные
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs">7</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === 'history'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <AccessTimeOutlined sx={{ fontSize: 16 }} />
                История
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Approval Content */}
              {activeTab === 'approval' && (
                <div>
              {/* Текущий статус */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center">
                  <InfoOutlined sx={{ fontSize: 18 }} className="mr-2 text-blue-600" />
                  Текущий статус
                </h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-slate-600">Этап:</span> <span className="font-medium">2 из 4 — Финансовый директор</span></p>
                  <p><span className="text-slate-600">Срок:</span> до 16.12.2024 <span className="text-orange-600 font-medium">(осталось 2 дня)</span></p>
                  <p><span className="text-slate-600">Автоэскалация:</span> включена (через 3 дня)</p>
                </div>
              </div>

              {/* Маршрут согласования */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                  <AccountTreeOutlined sx={{ fontSize: 20 }} className="mr-2 text-blue-600" />
                  Маршрут согласования
                </h3>

                <div className="relative pl-8">
                  {/* Vertical Line */}
                  <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-slate-200"></div>

                  <div className="space-y-4">
                    {/* Этап 1: Инициатор */}
                    <div className="relative">
                      <div className="absolute -left-8 top-0">
                        <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <div className="border-b border-slate-200 pb-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-slate-900 text-sm">1. Инициатор</h4>
                          <span className="text-xs text-green-600 font-medium">✓ Согласовано</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Avatar initials="ИИ" size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">Иванов Иван Иванович</p>
                            <p className="text-xs text-slate-500">Создал: 12.12.2024, 14:23</p>
                          </div>
                        </div>
                        <p className="text-xs text-green-600 mt-2">✓ Согласовано автоматически</p>
                      </div>
                    </div>

                    {/* Этап 2: Финансовый директор - Активный */}
                    <div className="relative">
                      <div className="absolute -left-8 top-0">
                        <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <div className="border-2 border-orange-400 rounded-lg p-4 mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-slate-900 text-sm">2. Финансовый директор</h4>
                          <span className="text-xs text-orange-600 font-medium">🔄 В работе</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-3">
                          <Avatar initials="ПА" size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">Петрова Анна Сергеевна</p>
                            <p className="text-xs text-slate-500">Назначено: 12.12.2024, 14:25 • ⏱ В работе 2 дня</p>
                          </div>
                        </div>
                        {documentStatus !== 'Согласовано' && documentStatus !== 'Отклонено' && (
                          <div className="flex items-center gap-2">
                            <Button variant="success" size="sm" className="text-xs px-3 py-1.5">
                              ✓ Согласовать
                            </Button>
                            <Button variant="error" size="sm" className="text-xs px-3 py-1.5">
                              Отклонить
                            </Button>
                            <Button variant="outline" size="sm" className="text-xs px-3 py-1.5">
                              Запросить правки
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Этап 3: Юридический отдел */}
                    <div className="relative">
                      <div className="absolute -left-8 top-0">
                        <div className="w-7 h-7 rounded-full bg-slate-300 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                        </div>
                      </div>
                      <div className="border-b border-slate-200 pb-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-slate-900 text-sm">3. Юридический отдел</h4>
                          <span className="text-xs text-slate-500 font-medium">⏳ Ожидает</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Avatar initials="СП" size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">Сидоров Петр Константинович</p>
                            <p className="text-xs text-slate-500">Ожидает завершения предыдущего этапа</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Этап 4: Генеральный директор */}
                    <div className="relative">
                      <div className="absolute -left-8 top-0">
                        <div className="w-7 h-7 rounded-full bg-slate-300 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                        </div>
                      </div>
                      <div className="pb-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-slate-900 text-sm">4. Генеральный директор</h4>
                          <span className="text-xs text-slate-500 font-medium">⏳ Ожидает</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Avatar initials="КЕ" size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">Козлова Елена Викторовна</p>
                            <p className="text-xs text-slate-500">Финальное утверждение</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
                </div>
              )}

              {/* Comments Content */}
              {activeTab === 'comments' && (
                <div>
              {/* Форма добавления комментария */}
              <div className="mb-6">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Написать комментарий..."
                  className="w-full min-h-[120px] p-4 border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                      <AttachFileOutlined sx={{ fontSize: 16 }} />
                      <span>Файл</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                      <AlternateEmailOutlined sx={{ fontSize: 16 }} />
                      <span>Упомянуть</span>
                    </button>
                  </div>
                  <Button variant="primary" size="sm">
                    Отправить
                  </Button>
                </div>
              </div>

              {/* Список комментариев */}
              <div className="space-y-4">
                {/* Комментарий 1 */}
                <div className="border-b border-slate-200 pb-4">
                  <div className="flex items-start space-x-3">
                    <Avatar initials="ПА" size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-semibold text-slate-900">Петрова Анна Сергеевна</span>
                        <span className="text-xs text-slate-500">13.12.2024, 10:30</span>
                      </div>
                      <p className="text-sm text-slate-700 mb-2">
                        Проверила сумму договора. Нужно уточнить условия оплаты - возможна ли отсрочка до 21 дня вместо 14?
                      </p>
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
                          <ReplyOutlined sx={{ fontSize: 14 }} />
                          <span>Ответить</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
                          <ThumbUpOutlined sx={{ fontSize: 14 }} />
                          <span>2</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Ответ на комментарий */}
                  <div className="ml-12 mt-3 flex items-start space-x-3">
                    <Avatar initials="ИИ" size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-semibold text-slate-900">Иванов Иван Иванович</span>
                        <span className="text-xs text-slate-500">13.12.2024, 11:15</span>
                        <span className="text-xs text-slate-500">• 💬 в ответ Петровой А.С.</span>
                      </div>
                      <p className="text-sm text-slate-700 mb-2">
                        <span className="text-blue-600 font-medium">@Петрова Анна</span>, согласовал с контрагентом - готовы дать 21 день отсрочки. Внес изменения в договор.
                      </p>
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
                          <ReplyOutlined sx={{ fontSize: 14 }} />
                          <span>Ответить</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
                          <ThumbUpOutlined sx={{ fontSize: 14 }} />
                          <span>1</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Assistant комментарий */}
                <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <AutoAwesomeOutlined sx={{ fontSize: 16 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-semibold text-blue-900">AI Assistant</span>
                        <span className="text-xs text-blue-600">13.12.2024, 11:16</span>
                      </div>
                      <p className="text-sm text-blue-900 mb-3 flex items-start">
                        <LightbulbOutlined sx={{ fontSize: 16 }} className="mr-2 mt-0.5" />
                        Обнаружил похожий договор №2023-789 с отсрочкой платежа 21 день. Использовать как шаблон для формулировок?
                      </p>
                      <button className="inline-flex items-center space-x-2 px-4 py-2 bg-white hover:bg-blue-100 border border-blue-300 rounded-lg text-xs text-blue-900 font-medium transition-colors">
                        <DescriptionOutlined sx={{ fontSize: 14 }} />
                        <span>Открыть договор №2023-789</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
                </div>
              )}

              {/* Related Content */}
              {activeTab === 'related' && (
                <div>
              {/* Приложения к договору */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                  <AttachFileOutlined sx={{ fontSize: 20 }} className="mr-2 text-blue-600" />
                  Приложения к договору
                </h3>
                <div className="space-y-3">
                  {/* Приложение 1 - PDF */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                        <DescriptionOutlined sx={{ fontSize: 24 }} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">Приложение №1 - Спецификация товаров.pdf</h4>
                        <p className="text-xs text-slate-500">1.2 MB • Загружено 12.12.2024</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <DownloadOutlined sx={{ fontSize: 18 }} />
                    </button>
                  </div>

                  {/* Приложение 2 - Excel */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">Приложение №2 - График поставок.xlsx</h4>
                        <p className="text-xs text-slate-500">340 KB • Загружено 12.12.2024</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <DownloadOutlined sx={{ fontSize: 18 }} />
                    </button>
                  </div>

                  {/* Приложение 3 - PDF */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                        <DescriptionOutlined sx={{ fontSize: 24 }} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">Приложение №3 - Акт сверки взаиморасчетов.pdf</h4>
                        <p className="text-xs text-slate-500">890 KB • Загружено 12.12.2024</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <DownloadOutlined sx={{ fontSize: 18 }} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Связанные документы */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                  <LinkOutlined sx={{ fontSize: 20 }} className="mr-2 text-blue-600" />
                  Связанные документы
                </h3>
                <div className="space-y-3">
                  {/* Договор предыдущий */}
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <DescriptionOutlined sx={{ fontSize: 24 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">Договор №2023-789 (предыдущий период)</h4>
                      <p className="text-xs text-slate-500">2,100,000 сом • 01.01.2024 - 31.12.2024</p>
                    </div>
                  </div>

                  {/* Счет */}
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-yellow-500 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">Счет №156 на предоплату (50%)</h4>
                      <p className="text-xs text-slate-500">1,225,000 сом • Выставлен 14.12.2024</p>
                    </div>
                  </div>

                  {/* Накладная */}
                  <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">ЭТТ Н №1234 (первая поставка)</h4>
                      <p className="text-xs text-slate-500">Ожидается • Январь 2025</p>
                    </div>
                  </div>
                </div>
              </div>
                </div>
              )}

              {/* History Content */}
              {activeTab === 'history' && (
                <div>
              <div className="space-y-0">
                {/* История событие 1 */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">14.12.2024 09:15</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Иванов И.И.</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <EditOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Изменил срок оплаты с 14 на 21 день
                    </span>
                  </div>
                </div>

                {/* История событие 2 - AI Agent */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">13.12.2024 11:30</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">AI Agent</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <LightbulbOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Автоматически проставил НДС 20% (408,333 сом)
                    </span>
                  </div>
                </div>

                {/* История событие 3 */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">13.12.2024 11:15</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Иванов И.И.</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <CommentOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Оставил комментарий в ответ Петровой А.С.
                    </span>
                  </div>
                </div>

                {/* История событие 4 */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">13.12.2024 10:30</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Петрова А.С.</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <CommentOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Оставила комментарий с вопросом об отсрочке
                    </span>
                  </div>
                </div>

                {/* История событие 5 */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">12.12.2024 16:45</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Петрова А.С.</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <VisibilityOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Просмотрела документ
                    </span>
                  </div>
                </div>

                {/* История событие 6 - Система */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">12.12.2024 14:25</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Система</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700">Отправлено на согласование Петровой А.С.</span>
                  </div>
                </div>

                {/* История событие 7 - AI Agent */}
                <div className="flex items-start py-4 border-b border-slate-100">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">12.12.2024 14:23</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">AI Agent</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <LightbulbOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Распознал документ и заполнил поля: Сумма: 2,450,000 сом • Контрагент: Газпромнефть • Срок: 01.01-31.12.2025
                    </span>
                  </div>
                </div>

                {/* История событие 8 */}
                <div className="flex items-start py-4">
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm text-slate-500">12.12.2024 14:23</span>
                  </div>
                  <div className="w-40 flex-shrink-0">
                    <span className="text-sm font-medium text-slate-900">Иванов И.И.</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 flex items-center">
                      <CloudUploadOutlined sx={{ fontSize: 16 }} className="mr-1" />
                      Загрузил файл Договор_2024-456_Газпромнефть.pdf (2.4 MB)
                    </span>
                  </div>
                </div>
              </div>
                </div>
              )}

              {/* Document Preview */}
              {activeTab === 'document' && (
                <div className="space-y-6">
              <div className="text-center py-6">
                <DescriptionOutlined sx={{ fontSize: 64 }} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Договор_2024-456_Газпромнефть.pdf</h3>
                <p className="text-sm text-slate-600 mb-6">Превью документа (12 страниц)</p>
                <div className="flex items-center justify-center space-x-3">
                  <Button variant="outline" size="sm">
                    <VisibilityOutlined sx={{ fontSize: 16 }} className="mr-2" />
                    Увеличить
                  </Button>
                  <Button variant="outline" size="sm">
                    <DownloadOutlined sx={{ fontSize: 16 }} className="mr-2" />
                    Скачать оригинал
                  </Button>
                  <Button variant="outline" size="sm">
                    <OpenInNewOutlined sx={{ fontSize: 16 }} className="mr-2" />
                    Открыть в новой вкладке
                  </Button>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4 text-left">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">ИМЯ ФАЙЛА</p>
                    <p className="text-sm font-medium text-slate-900">Договор_2024-456.pdf</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">РАЗМЕР</p>
                    <p className="text-sm font-medium text-slate-900">2.4 MB</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">СТРАНИЦ</p>
                    <p className="text-sm font-medium text-slate-900">12</p>
                  </div>
                </div>
                <div className="text-left mt-4">
                  <p className="text-xs text-slate-500 mb-1">ЗАГРУЖЕН</p>
                  <p className="text-sm font-medium text-slate-900">12.12.2024, 14:23</p>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="border border-blue-200 bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                  <AutoAwesomeOutlined sx={{ fontSize: 20 }} className="mr-2" />
                  AI-анализ документа
                </h3>
                <div className="space-y-2">
                  <div className="flex items-start text-sm">
                    <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600 mr-2" />
                    <span className="text-blue-900">Распознан тип: Договор поставки</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600 mr-2" />
                    <span className="text-blue-900">Извлечена сумма: 2,450,000 сом</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600 mr-2" />
                    <span className="text-blue-900">Контрагент найден в базе</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600 mr-2" />
                    <span className="text-blue-900">Обнаружено 5 приложений к договору</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <WarningAmberOutlined sx={{ fontSize: 16 }} className="text-orange-500 mr-2" />
                    <span className="text-orange-900">Требуется печать и подпись генерального директора</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <LightbulbOutlined sx={{ fontSize: 16 }} className="text-blue-600 mr-2" />
                    <span className="text-blue-900">Похожий договор №2023-789 (прошлый год, 2.1M сом)</span>
                  </div>
                </div>
              </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Быстрая информация */}
          <Card>
            <h3 className="text-sm font-bold text-slate-900 mb-4">БЫСТРАЯ ИНФОРМАЦИЯ</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">Тип: Договор</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Категория: Поставка</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Приоритет: Высокий</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Теги:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  <Badge variant="info">#нефтепродукты</Badge>
                  <Badge variant="info">#2025</Badge>
                </div>
              </div>
              <div className="border-t border-slate-200 pt-3">
                <p className="text-xs text-slate-500 mb-1">От: Иванов И.И.</p>
                <p className="text-xs text-slate-500 mb-1">Создан: {doc.date}</p>
                <p className="text-xs text-slate-500 mb-1">Обновлен: 14.12.2024</p>
                <p className="text-xs text-red-600 mb-1 font-medium">Срок: до 16.12.2024</p>
              </div>
            </div>
          </Card>

          {/* Участники */}
          <Card>
            <h3 className="text-sm font-bold text-slate-900 mb-4">УЧАСТНИКИ</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Avatar initials="ИИ" size="sm" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Иванов И.И.</p>
                  <p className="text-xs text-slate-500">Инициатор</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Avatar initials="ПА" size="sm" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Петрова А.С.</p>
                  <p className="text-xs text-slate-500">Согласующий</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Avatar initials="СП" size="sm" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Сидоров П.К.</p>
                  <p className="text-xs text-slate-500">Юрист</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Avatar initials="КЕ" size="sm" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Козлова Е.В.</p>
                  <p className="text-xs text-slate-500">Эксперт</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Быстрые действия */}
          {documentStatus !== 'Согласовано' && documentStatus !== 'Отклонено' && (
            <Card>
              <h3 className="text-sm font-bold text-slate-900 mb-4">БЫСТРЫЕ ДЕЙСТВИЯ</h3>
              <div className="space-y-2">
                <Button
                  variant="success"
                  className="w-full"
                  onClick={() => setIsApprovalModalOpen(true)}
                >
                  <CheckCircleOutlined sx={{ fontSize: 18 }} className="mr-2" />
                  Согласовать
                </Button>
                <Button
                  variant="error"
                  className="w-full"
                  onClick={() => setIsRejectionModalOpen(true)}
                >
                  <CancelOutlined sx={{ fontSize: 18 }} className="mr-2" />
                  Отклонить
                </Button>
              </div>
            </Card>
          )}

          {/* AI Ассистент */}
          <Card className="border-blue-200 bg-blue-50">
            <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center">
              <AutoAwesomeOutlined sx={{ fontSize: 16 }} className="mr-2" />
              AI Ассистент
            </h3>
            <p className="text-xs text-blue-800 mb-3">Могу помочь с этим договором:</p>
            <div className="space-y-2">
              <button
                onClick={() => setShowCheckErrorsModal(true)}
                className="w-full text-left px-3 py-2 bg-white hover:bg-blue-100 rounded-lg text-xs text-blue-900 transition-colors flex items-center"
              >
                <SearchOutlined sx={{ fontSize: 16 }} className="mr-2" />
                Проверить документ на ошибки
              </button>
              <button
                onClick={() => setShowCompareModal(true)}
                className="w-full text-left px-3 py-2 bg-white hover:bg-blue-100 rounded-lg text-xs text-blue-900 transition-colors flex items-center"
              >
                <BarChartOutlined sx={{ fontSize: 16 }} className="mr-2" />
                Сравнить с договором 2023-789
              </button>
              <button
                onClick={() => setShowSimilarDocsModal(true)}
                className="w-full text-left px-3 py-2 bg-white hover:bg-blue-100 rounded-lg text-xs text-blue-900 transition-colors flex items-center"
              >
                <SearchOutlined sx={{ fontSize: 16 }} className="mr-2" />
                Найти похожие договоры
              </button>
              <button
                onClick={() => setShowSuggestionsModal(true)}
                className="w-full text-left px-3 py-2 bg-white hover:bg-blue-100 rounded-lg text-xs text-blue-900 transition-colors flex items-center"
              >
                <EditOutlined sx={{ fontSize: 16 }} className="mr-2" />
                Предложить формулировки
              </button>
              <button
                onClick={() => setShowVatModal(true)}
                className="w-full text-left px-3 py-2 bg-white hover:bg-blue-100 rounded-lg text-xs text-blue-900 transition-colors flex items-center"
              >
                <CalculateOutlined sx={{ fontSize: 16 }} className="mr-2" />
                Пересчитать НДС
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Approval Modal */}
      <ApprovalModal
        isOpen={isApprovalModalOpen}
        onClose={() => setIsApprovalModalOpen(false)}
        onApprove={handleApprove}
        document={{
          number: doc.number,
          title: doc.title,
          counterparty: doc.counterparty,
          amount: doc.amount,
          currency: doc.currency,
          author: 'Иванов И.И.',
          validityPeriod: '01.01.2025 - 31.12.2025',
        }}
      />

      {/* Rejection Modal */}
      <RejectionModal
        isOpen={isRejectionModalOpen}
        onClose={() => setIsRejectionModalOpen(false)}
        onReject={handleReject}
        document={{
          number: doc.number,
          title: doc.title,
          counterparty: doc.counterparty,
          amount: doc.amount,
          currency: doc.currency,
          author: 'Иванов И.И.',
          validityPeriod: '01.01.2025 - 31.12.2025',
        }}
      />

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type={documentStatus === 'Согласовано' ? 'success' : 'error'}
          onClose={() => setShowToast(false)}
        />
      )}

      {/* AI Assistant Modal - Check Errors */}
      {showCheckErrorsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCheckErrorsModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <SearchOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Проверка документа</h3>
                  <p className="text-sm text-slate-500">AI-анализ на ошибки</p>
                </div>
              </div>
              <button onClick={() => setShowCheckErrorsModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>
            <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <TaskAltOutlined className="text-green-600 mt-0.5" sx={{ fontSize: 20 }} />
                  <div>
                    <p className="text-sm font-medium text-green-800">Реквизиты контрагента</p>
                    <p className="text-xs text-green-700">ИНН и наименование соответствуют базе данных</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <TaskAltOutlined className="text-green-600 mt-0.5" sx={{ fontSize: 20 }} />
                  <div>
                    <p className="text-sm font-medium text-green-800">Сумма договора</p>
                    <p className="text-xs text-green-700">Расчёт суммы и НДС корректен</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <WarningAmberOutlined className="text-yellow-600 mt-0.5" sx={{ fontSize: 20 }} />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">Срок действия договора</p>
                    <p className="text-xs text-yellow-700">Рекомендуется уточнить дату начала действия</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <TaskAltOutlined className="text-green-600 mt-0.5" sx={{ fontSize: 20 }} />
                  <div>
                    <p className="text-sm font-medium text-green-800">Условия оплаты</p>
                    <p className="text-xs text-green-700">Соответствуют стандартным условиям компании</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
                  <ErrorOutlineOutlined className="text-red-600 mt-0.5" sx={{ fontSize: 20 }} />
                  <div>
                    <p className="text-sm font-medium text-red-800">Подпись и печать</p>
                    <p className="text-xs text-red-700">Требуется подпись генерального директора</p>
                  </div>
                </div>
              </div>
              <div className="mt-5 p-4 bg-slate-50 rounded-lg">
                <p className="text-sm font-medium text-slate-900 mb-2">Итог проверки</p>
                <p className="text-xs text-slate-600">Найдено: 1 ошибка, 1 предупреждение, 3 пункта в норме</p>
              </div>
            </div>
            <div className="flex justify-end px-6 py-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setShowCheckErrorsModal(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Modal - Compare Documents */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCompareModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <CompareArrowsOutlined className="text-purple-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Сравнение договоров</h3>
                  <p className="text-sm text-slate-500">{doc?.number} vs №2023-789</p>
                </div>
              </div>
              <button onClick={() => setShowCompareModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>
            <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-600 font-medium mb-1">ТЕКУЩИЙ ДОГОВОР</p>
                  <p className="text-sm font-semibold text-slate-900">{doc?.number}</p>
                  <p className="text-xs text-slate-600">{new Intl.NumberFormat('ru-RU').format(doc?.amount || 0)} сом</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 font-medium mb-1">ДОГОВОР ДЛЯ СРАВНЕНИЯ</p>
                  <p className="text-sm font-semibold text-slate-900">№2023-789</p>
                  <p className="text-xs text-slate-600">2,100,000 сом</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">СУММА ДОГОВОРА</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-900">{new Intl.NumberFormat('ru-RU').format(doc?.amount || 0)} сом</span>
                    <span className="text-xs text-green-600 font-medium">+16.7%</span>
                    <span className="text-sm text-slate-600">2,100,000 сом</span>
                  </div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">СРОК ДЕЙСТВИЯ</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-900">12 месяцев</span>
                    <span className="text-xs text-slate-400">—</span>
                    <span className="text-sm text-slate-600">12 месяцев</span>
                  </div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">УСЛОВИЯ ОПЛАТЫ</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-900">50% предоплата</span>
                    <span className="text-xs text-yellow-600 font-medium">Изменено</span>
                    <span className="text-sm text-slate-600">30% предоплата</span>
                  </div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">КОНТРАГЕНТ</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-900">{doc?.counterparty}</span>
                    <span className="text-xs text-slate-400">—</span>
                    <span className="text-sm text-slate-600">{doc?.counterparty}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end px-6 py-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setShowCompareModal(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Modal - Similar Documents */}
      {showSimilarDocsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowSimilarDocsModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <ContentCopyOutlined className="text-green-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Похожие договоры</h3>
                  <p className="text-sm text-slate-500">Найдено 4 похожих документа</p>
                </div>
              </div>
              <button onClick={() => setShowSimilarDocsModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>
            <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
              <div className="space-y-3">
                {[
                  { id: '2023-789', number: '№2023-789', date: '15.03.2023', amount: '2,100,000', match: 94 },
                  { id: '2023-456', number: '№2023-456', date: '22.06.2023', amount: '1,850,000', match: 87 },
                  { id: '2022-234', number: '№2022-234', date: '10.11.2022', amount: '2,300,000', match: 82 },
                  { id: '2024-123', number: '№2024-123', date: '05.02.2024', amount: '1,950,000', match: 78 },
                ].map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setShowSimilarDocsModal(false);
                      navigate(`/documents/${item.id}`, { state: { from: 'document', fromLabel: doc?.number, fromPath: `/documents/${id}` } });
                    }}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <DescriptionOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.number}</p>
                        <p className="text-xs text-slate-500">{item.date} • {item.amount} сом</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        item.match >= 90 ? 'bg-green-100 text-green-700' :
                        item.match >= 80 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {item.match}% совпадение
                      </span>
                      <ChevronRightOutlined className="text-slate-400" sx={{ fontSize: 18 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end px-6 py-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setShowSimilarDocsModal(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Modal - Suggest Formulations */}
      {showSuggestionsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowSuggestionsModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-xl mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <FormatQuoteOutlined className="text-orange-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Предложения AI</h3>
                  <p className="text-sm text-slate-500">Рекомендуемые формулировки</p>
                </div>
              </div>
              <button onClick={() => { setShowSuggestionsModal(false); setAppliedSuggestions([]); }} className="p-2 hover:bg-slate-100 rounded-lg">
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>
            <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
              <div className="space-y-4">
                {[
                  { id: 0, section: 'ПУНКТ 3.2 — УСЛОВИЯ ПОСТАВКИ', text: 'Поставка осуществляется в течение 14 рабочих дней с момента получения предоплаты на расчётный счёт Поставщика.' },
                  { id: 1, section: 'ПУНКТ 5.1 — ОТВЕТСТВЕННОСТЬ СТОРОН', text: 'В случае нарушения сроков поставки Поставщик уплачивает Покупателю неустойку в размере 0,1% от стоимости недопоставленного товара за каждый день просрочки.' },
                  { id: 2, section: 'ПУНКТ 7.3 — ФОРС-МАЖОР', text: 'Сторона, для которой создалась невозможность исполнения обязательств, обязана уведомить другую сторону в течение 5 рабочих дней с момента наступления форс-мажорных обстоятельств.' },
                ].map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border transition-all ${
                      appliedSuggestions.includes(item.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-slate-500 font-medium">{item.section}</p>
                      {appliedSuggestions.includes(item.id) ? (
                        <span className="flex items-center text-xs text-green-600 font-medium">
                          <CheckCircleOutlined sx={{ fontSize: 14 }} className="mr-1" />
                          Применено
                        </span>
                      ) : (
                        <button
                          onClick={() => setAppliedSuggestions([...appliedSuggestions, item.id])}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Применить
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 italic">"{item.text}"</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between px-6 py-4 bg-slate-50 border-t border-slate-200">
              {appliedSuggestions.length === 3 ? (
                <span className="flex items-center text-sm text-green-600 font-medium">
                  <CheckCircleOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                  Все формулировки применены
                </span>
              ) : (
                <button
                  onClick={() => setAppliedSuggestions([0, 1, 2])}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Применить все
                </button>
              )}
              <button
                onClick={() => { setShowSuggestionsModal(false); setAppliedSuggestions([]); }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Modal - VAT Calculator */}
      {showVatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowVatModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <CalculateOutlined className="text-indigo-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Расчёт НДС</h3>
                  <p className="text-sm text-slate-500">Пересчёт суммы договора</p>
                </div>
              </div>
              <button onClick={() => setShowVatModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <CloseOutlined className="text-slate-400" sx={{ fontSize: 20 }} />
              </button>
            </div>
            <div className="px-6 py-5">
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">СУММА ДОГОВОРА</p>
                  <p className="text-2xl font-bold text-slate-900">{new Intl.NumberFormat('ru-RU').format(doc?.amount || 0)} сом</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-600 mb-1">СУММА БЕЗ НДС</p>
                    <p className="text-lg font-bold text-slate-900">{new Intl.NumberFormat('ru-RU').format(Math.round((doc?.amount || 0) / 1.12))} сом</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-xs text-green-600 mb-1">НДС (12%)</p>
                    <p className="text-lg font-bold text-slate-900">{new Intl.NumberFormat('ru-RU').format(Math.round((doc?.amount || 0) - (doc?.amount || 0) / 1.12))} сом</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Ставка НДС:</span>
                    <span className="font-medium text-slate-900">12%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-slate-600">НДС включён в сумму:</span>
                    <span className="font-medium text-green-600">Да</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end px-6 py-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setShowVatModal(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
