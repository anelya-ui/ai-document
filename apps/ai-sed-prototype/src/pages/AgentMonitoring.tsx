import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlined from '@mui/icons-material/TrendingDownOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import StorageOutlined from '@mui/icons-material/StorageOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import PlaylistAddCheckOutlined from '@mui/icons-material/PlaylistAddCheckOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import GpsFixedOutlined from '@mui/icons-material/GpsFixedOutlined';
import ChevronRightOutlined from '@mui/icons-material/ChevronRightOutlined';
import TableChartOutlined from '@mui/icons-material/TableChartOutlined';
import DataObjectOutlined from '@mui/icons-material/DataObject';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import { agents } from '../data/agents';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export const AgentMonitoring: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as { from?: string; fromLabel?: string; fromPath?: string } | null;
  const [activeTab, setActiveTab] = useState<'monitoring' | 'routes' | 'popular' | 'logs' | 'config' | 'performance' | 'rules' | 'audit' | 'reports' | 'forecasts' | 'insights' | 'models' | 'reports5' | 'connections' | 'sync'>('monitoring');
  const [auditActionFilter, setAuditActionFilter] = useState('all');
  const [auditUserFilter, setAuditUserFilter] = useState('all');
  const [auditDocTypeFilter, setAuditDocTypeFilter] = useState('all');
  const [auditDate, setAuditDate] = useState('');

  // Logs filters state
  const [logSystemFilter, setLogSystemFilter] = useState<string>('all');
  const [logLevelFilter, setLogLevelFilter] = useState<string>('all');
  const [logTimeFilter, setLogTimeFilter] = useState<string>('1h');

  // Model modal state
  const [showModelModal, setShowModelModal] = useState(false);
  const [modalMode, setModalMode] = useState<'update' | 'configure' | 'train' | 'reindex' | 'optimize'>('update');
  const [selectedModel, setSelectedModel] = useState<{ name: string; version: string; type: string } | null>(null);
  const [updateProgress, setUpdateProgress] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [isReindexing, setIsReindexing] = useState(false);
  const [reindexProgress, setReindexProgress] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizeProgress, setOptimizeProgress] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // OCR config state
  const [ocrLanguages, setOcrLanguages] = useState(['ru', 'en']);
  const [ocrDpi, setOcrDpi] = useState(150);
  const [ocrAutoRotate, setOcrAutoRotate] = useState(true);
  const [ocrRemoveNoise, setOcrRemoveNoise] = useState(true);

  // Training config state
  const [trainingDataset, setTrainingDataset] = useState('current');
  const [trainingEpochs, setTrainingEpochs] = useState(10);
  const [trainingLearningRate, setTrainingLearningRate] = useState(0.001);

  // Reindex config state
  const [reindexScope, setReindexScope] = useState<'all' | 'new' | 'failed'>('all');

  // Optimize config state
  const [optimizeCompact, setOptimizeCompact] = useState(true);
  const [optimizeRebuildIndex, setOptimizeRebuildIndex] = useState(false);

  // Report modal state
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<{ name: string; description: string } | null>(null);
  const [reportDateFrom, setReportDateFrom] = useState('2024-12-01');
  const [reportDateTo, setReportDateTo] = useState('2024-12-31');
  const [reportFormat, setReportFormat] = useState<'pdf' | 'xlsx' | 'csv'>('pdf');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportProgress, setReportProgress] = useState(0);
  const [reportReady, setReportReady] = useState(false);

  // Connection modal state
  const [showConnectionModal, setShowConnectionModal] = useState(false);
  const [connectionModalMode, setConnectionModalMode] = useState<'configure' | 'test'>('configure');
  const [selectedConnection, setSelectedConnection] = useState<{ name: string; type: string } | null>(null);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [testConnectionResult, setTestConnectionResult] = useState<'success' | 'error' | null>(null);
  const [connectionUrl, setConnectionUrl] = useState('http://192.168.1.10/accounting');
  const [connectionTimeout, setConnectionTimeout] = useState(30);
  const [connectionRetries, setConnectionRetries] = useState(3);
  const [connectionSyncInterval, setConnectionSyncInterval] = useState(5);

  // Handle model update
  const handleModelUpdate = (modelName: string, version: string, type: string) => {
    setSelectedModel({ name: modelName, version, type });
    setModalMode('update');
    setShowModelModal(true);
    setUpdateProgress(0);
    setIsUpdating(false);
  };

  // Handle model configure
  const handleModelConfigure = (modelName: string, version: string, type: string) => {
    setSelectedModel({ name: modelName, version, type });
    setModalMode('configure');
    setShowModelModal(true);
  };

  // Handle model training
  const handleModelTrain = (modelName: string, version: string, type: string) => {
    setSelectedModel({ name: modelName, version, type });
    setModalMode('train');
    setShowModelModal(true);
    setTrainingProgress(0);
    setIsTraining(false);
  };

  // Handle reindex
  const handleModelReindex = (modelName: string, version: string, type: string) => {
    setSelectedModel({ name: modelName, version, type });
    setModalMode('reindex');
    setShowModelModal(true);
    setReindexProgress(0);
    setIsReindexing(false);
  };

  // Handle optimize
  const handleModelOptimize = (modelName: string, version: string, type: string) => {
    setSelectedModel({ name: modelName, version, type });
    setModalMode('optimize');
    setShowModelModal(true);
    setOptimizeProgress(0);
    setIsOptimizing(false);
  };

  const startModelUpdate = () => {
    setIsUpdating(true);
    setUpdateProgress(0);
  };

  const startModelTraining = () => {
    setIsTraining(true);
    setTrainingProgress(0);
  };

  const startReindexing = () => {
    setIsReindexing(true);
    setReindexProgress(0);
  };

  const startOptimizing = () => {
    setIsOptimizing(true);
    setOptimizeProgress(0);
  };

  const saveConfiguration = () => {
    setShowModelModal(false);
    setToastMessage(`Настройки "${selectedModel?.name}" сохранены`);
    setToastType('success');
    setShowToast(true);
  };

  // Handle report generation
  const handleGenerateReport = (reportName: string, reportDescription: string) => {
    setSelectedReport({ name: reportName, description: reportDescription });
    setShowReportModal(true);
    setReportProgress(0);
    setIsGeneratingReport(false);
    setReportReady(false);
  };

  const startReportGeneration = () => {
    setIsGeneratingReport(true);
    setReportProgress(0);
    setReportReady(false);
  };

  const downloadReport = () => {
    setShowReportModal(false);
    setToastMessage(`Отчет "${selectedReport?.name}" успешно скачан`);
    setToastType('success');
    setShowToast(true);
  };

  // Handle connection configure
  const handleConnectionConfigure = (connectionName: string, connectionType: string) => {
    setSelectedConnection({ name: connectionName, type: connectionType });
    setConnectionModalMode('configure');
    setShowConnectionModal(true);
  };

  // Handle connection test
  const handleConnectionTest = (connectionName: string, connectionType: string) => {
    setSelectedConnection({ name: connectionName, type: connectionType });
    setConnectionModalMode('test');
    setShowConnectionModal(true);
    setIsTestingConnection(false);
    setTestConnectionResult(null);
  };

  // Start connection test
  const startConnectionTest = () => {
    setIsTestingConnection(true);
    setTestConnectionResult(null);
    // Simulate test after 2 seconds
    setTimeout(() => {
      setIsTestingConnection(false);
      setTestConnectionResult(Math.random() > 0.2 ? 'success' : 'error');
    }, 2000);
  };

  // Save connection settings
  const saveConnectionSettings = () => {
    setShowConnectionModal(false);
    setToastMessage(`Настройки "${selectedConnection?.name}" сохранены`);
    setToastType('success');
    setShowToast(true);
  };

  // Simulate update progress
  useEffect(() => {
    if (isUpdating && updateProgress < 100) {
      const timer = setTimeout(() => {
        setUpdateProgress(prev => {
          const increment = Math.random() * 15 + 5;
          return Math.min(prev + increment, 100);
        });
      }, 300);
      return () => clearTimeout(timer);
    } else if (isUpdating && updateProgress >= 100) {
      setIsUpdating(false);
      setShowModelModal(false);
      setToastMessage(`Модель "${selectedModel?.name}" успешно обновлена`);
      setToastType('success');
      setShowToast(true);
    }
  }, [isUpdating, updateProgress, selectedModel]);

  // Simulate training progress
  useEffect(() => {
    if (isTraining && trainingProgress < 100) {
      const timer = setTimeout(() => {
        setTrainingProgress(prev => {
          const increment = Math.random() * 8 + 2;
          return Math.min(prev + increment, 100);
        });
      }, 500);
      return () => clearTimeout(timer);
    } else if (isTraining && trainingProgress >= 100) {
      setIsTraining(false);
      setShowModelModal(false);
      setToastMessage(`Модель "${selectedModel?.name}" успешно дообучена`);
      setToastType('success');
      setShowToast(true);
    }
  }, [isTraining, trainingProgress, selectedModel]);

  // Simulate reindex progress
  useEffect(() => {
    if (isReindexing && reindexProgress < 100) {
      const timer = setTimeout(() => {
        setReindexProgress(prev => {
          const increment = Math.random() * 12 + 3;
          return Math.min(prev + increment, 100);
        });
      }, 400);
      return () => clearTimeout(timer);
    } else if (isReindexing && reindexProgress >= 100) {
      setIsReindexing(false);
      setShowModelModal(false);
      setToastMessage(`Индекс "${selectedModel?.name}" успешно перестроен`);
      setToastType('success');
      setShowToast(true);
    }
  }, [isReindexing, reindexProgress, selectedModel]);

  // Simulate optimize progress
  useEffect(() => {
    if (isOptimizing && optimizeProgress < 100) {
      const timer = setTimeout(() => {
        setOptimizeProgress(prev => {
          const increment = Math.random() * 10 + 5;
          return Math.min(prev + increment, 100);
        });
      }, 350);
      return () => clearTimeout(timer);
    } else if (isOptimizing && optimizeProgress >= 100) {
      setIsOptimizing(false);
      setShowModelModal(false);
      setToastMessage(`База данных "${selectedModel?.name}" успешно оптимизирована`);
      setToastType('success');
      setShowToast(true);
    }
  }, [isOptimizing, optimizeProgress, selectedModel]);

  // Simulate report generation progress
  useEffect(() => {
    if (isGeneratingReport && reportProgress < 100) {
      const timer = setTimeout(() => {
        setReportProgress(prev => {
          const increment = Math.random() * 12 + 8;
          return Math.min(prev + increment, 100);
        });
      }, 300);
      return () => clearTimeout(timer);
    } else if (isGeneratingReport && reportProgress >= 100) {
      setIsGeneratingReport(false);
      setReportReady(true);
    }
  }, [isGeneratingReport, reportProgress]);

  const agent = agents.find(a => a.id === Number(id));

  if (!agent) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-slate-500">Агент не найден</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
            Вернуться к списку
          </Button>
        </div>
      </Layout>
    );
  }

  // Mock data for monitoring - different for each agent
  const metrics = agent?.id === 2
    ? {
        avgTime: { value: '2.1с', change: '-0.3с улучшение', direction: 'down' },
        total: { value: '342', change: '+48 за сегодня', direction: 'up' },
        relevance: { value: '87.3%', change: '+1.8% за неделю', direction: 'up' },
        index: { value: '15.2K', change: '+247 за неделю', direction: 'up' },
      }
    : agent?.id === 3
    ? {
        active: { value: '24', change: '+3 за сегодня', direction: 'up' },
        completed: { value: '156', change: '+18 к прошлой неделе', direction: 'up' },
        avgTime: { value: '1.8д', change: '-0.3д улучшение', direction: 'down' },
        escalations: { value: '3', change: '-2 за неделю', direction: 'down' },
      }
    : agent?.id === 4
    ? {
        checked: { value: '127', change: '+12', direction: 'up' },
        violations: { value: '0', change: 'Отлично', direction: 'excellent' },
        compliance: { value: '100%', change: 'Стабильно', direction: 'stable' },
        expiring: { value: '8', change: 'В течение 30 дней', direction: 'warning' },
      }
    : agent?.id === 5
    ? {
        forecasts: { value: '45', change: '+8 за неделю', direction: 'up' },
        accuracy: { value: '89.3%', change: '+1.2% за месяц', direction: 'up' },
        models: { value: '6', change: '2 активных', direction: 'active' },
        insights: { value: '124', change: '+23 за неделю', direction: 'up' },
      }
    : agent?.id === 6
    ? {
        active: { value: '3', change: 'Все работают', direction: 'excellent' },
        uptime: { value: '99.7%', change: '+0.2%', direction: 'up' },
        syncsToday: { value: '2.3к', change: '+340', direction: 'up' },
        errors24h: { value: '0', change: 'Стабильно', direction: 'excellent' },
      }
    : {
        accuracy: { value: '95.8%', change: '+2.3%', direction: 'up' },
        processed: { value: '1,247', change: '+156 за сегодня', direction: 'up' },
        avgTime: { value: '2.3с', change: '-0.4с улучшение', direction: 'down' },
        errors: { value: '12', change: '3 за сегодня', direction: 'neutral' },
      };

  const recentDocuments = [
    { id: '2024-456', name: 'Договор поставки №2024-456', type: 'Газпромнефть', action: 'Классифицирован автоматически', time: '2 минуты назад', status: 'success' },
    { id: '789', name: 'Накладная №789', type: 'ТНК', action: 'OCR выполнен', time: '5 минут назад', status: 'success' },
    { id: '1234', name: 'Счет на оплату №1234', type: 'Лукойл', action: 'Извлечены реквизиты', time: '12 минут назад', status: 'success' },
    { id: '345', name: 'Акт №345', type: 'Роднеав А.', action: 'Требуется проверка', time: '18 минут назад', status: 'warning' },
    { id: '567', name: 'Письмо входящее №567', type: 'Партнёр б', action: 'Низкое качество скана', time: '25 минут назад', status: 'error' },
  ];

  // Recent queries for RAG agent
  const recentQueries = [
    { id: 1, query: 'Найди все договоры с Газпромнефтью за 2024 год', time: '1.8с', docs: '15 документов найдено', relevance: '92%', ago: '2 минуты назад' },
    { id: 2, query: 'Какие условия оплаты в договоре №2024-456?', time: '2.3с', docs: '1 документ', relevance: '95%', ago: '8 минут назад' },
    { id: 3, query: 'Сравни цены в счетах от Лукойл за последние 6 месяцев', time: '3.1с', docs: '23 документов', relevance: '88%', ago: '15 минут назад' },
    { id: 4, query: 'Какие документы требуют моего согласования?', time: '1.5с', docs: '8 документов', relevance: '98%', ago: '22 минуты назад' },
    { id: 5, query: 'Составь краткое резюме договора поставки №789', time: '2.8с', docs: '1 документ', relevance: '91%', ago: '35 минут назад' },
  ];

  // Active routes for Routing agent (ID 3)
  const activeRoutes = [
    { id: 1, doc: 'Договор поставки №2024-456', type: 'Договор', stage: '3 из 5', time: '2 дня в процессе', approver: 'Газпромнефть', status: 'active' },
    { id: 2, doc: 'Счет на оплату №1234', type: 'Счет', stage: '2 из 5', time: '1 день в процессе', approver: 'Лукойл', status: 'active' },
    { id: 3, doc: 'Накладная №789', type: 'Накладная', stage: 'Все этапы пройдены', time: '1.5 дня', approver: 'ТНК', status: 'completed' },
    { id: 4, doc: 'Акт выполненных работ №345', type: 'Акт', stage: '4 из 5', time: '3 дня в процессе', approver: 'Роднеав А', status: 'active' },
    { id: 5, doc: 'Договор аренды №678', type: 'Договор', stage: 'Все этапы пройдены', time: '2.1 дня', approver: 'Контрагент Б', status: 'completed' },
  ];

  // All active routes with detailed stages (24 total)
  const allActiveRoutes = [
    {
      id: 1,
      doc: 'Договор поставки №2024-456',
      company: 'Газпромнефть',
      type: 'Договор',
      time: '2.5 мин н',
      currentStage: 3,
      totalStages: 5,
      progress: '2 дня в процессе',
      status: 'active',
      stages: [
        { name: 'Инициатор', completed: true },
        { name: 'Юрист', completed: true },
        { name: 'Финдиректор', completed: false, current: true },
        { name: 'Генеральный', completed: false },
        { name: 'Подписание', completed: false },
      ],
    },
    {
      id: 2,
      doc: 'Счет на оплату №1234',
      company: 'Лукойл',
      type: 'Счет',
      time: '3.2 мин н',
      currentStage: 2,
      totalStages: 3,
      progress: '1 день в процессе',
      status: 'active',
      stages: [
        { name: 'Менеджер', completed: true },
        { name: 'Бухгалтерия', completed: false, current: true },
        { name: 'Оплата', completed: false },
      ],
    },
    {
      id: 3,
      doc: 'Акт выполненных работ №345',
      company: 'Подрядчик А',
      type: 'Акт',
      time: '8.7 мин н',
      currentStage: 4,
      totalStages: 5,
      progress: '5 дней в процессе ⚠',
      status: 'delayed',
      stages: [
        { name: 'Приемка', completed: true },
        { name: 'Технадзор', completed: true },
        { name: 'Отдел закупок', completed: true },
        { name: 'Финдиректор', completed: false, current: true },
        { name: 'Главбух', completed: false },
        { name: 'Оплата', completed: false },
      ],
    },
    {
      id: 4,
      doc: 'Спецификация №890',
      company: 'ТНК',
      type: 'Спецификация',
      time: '15.3 мин н',
      currentStage: 1,
      totalStages: 4,
      progress: '0.5 дней в процессе',
      status: 'active',
      stages: [
        { name: 'Менеджер', completed: false, current: true },
        { name: 'Юрист', completed: false },
        { name: 'Коммерческий', completed: false },
        { name: 'Генеральный', completed: false },
      ],
    },
    {
      id: 5,
      doc: 'Договор аренды №678',
      company: 'Арендодатель Б',
      type: 'Договор',
      time: '2.1 мес Р',
      currentStage: 3,
      totalStages: 5,
      progress: '1.5 дней в процессе',
      status: 'active',
      stages: [
        { name: 'Инициатор', completed: true },
        { name: 'Юрист', completed: true },
        { name: 'Коммерческий', completed: false, current: true },
        { name: 'Финеректор', completed: false },
        { name: 'Генеральный', completed: false },
      ],
    },
  ];

  // Popular queries for RAG agent
  const popularQueries = [
    { rank: 1, query: 'Найди все договоры с Газпромнефтью', count: 45, avgTime: '2.1с', relevance: '94%', category: 'Договоры' },
    { rank: 2, query: 'Какие документы требуют моего согласования?', count: 38, avgTime: '1.5с', relevance: '98%', category: 'Документы' },
    { rank: 3, query: 'Сравни цены в счетах от поставщика за 6 месяцев', count: 32, avgTime: '3.0с', relevance: '87%', category: 'Счета' },
    { rank: 4, query: 'Какие условия оплаты в договоре №2024-456?', count: 28, avgTime: '1.8с', relevance: '96%', category: 'Договоры' },
    { rank: 5, query: 'Составь краткое резюме договора поставки', count: 26, avgTime: '2.7с', relevance: '91%', category: 'Договоры' },
    { rank: 6, query: 'Найди прецеденты по спорам с контрагентом', count: 21, avgTime: '3.5с', relevance: '83%', category: 'Документы' },
    { rank: 7, query: 'Покажи все накладные от Лукойл за месяц', count: 19, avgTime: '2.3с', relevance: '89%', category: 'Документы' },
    { rank: 8, query: 'Какие договоры истекают в этом месяце?', count: 17, avgTime: '2.0с', relevance: '95%', category: 'Договоры' },
    { rank: 9, query: 'Сравни условия в разных договорах поставки', count: 15, avgTime: '3.8с', relevance: '85%', category: 'Договоры' },
    { rank: 10, query: 'Найди все акты выполненных работ за квартал', count: 13, avgTime: '2.5с', relevance: '92%', category: 'Документы' },
  ];

  // Performance data for chart - different for each agent
  const performanceData = agent?.id === 2
    ? [
        { day: 'Пн', queries: 42, successful: 40, errors: 2 },
        { day: 'Вт', queries: 55, successful: 53, errors: 2 },
        { day: 'Ср', queries: 48, successful: 46, errors: 2 },
        { day: 'Чт', queries: 58, successful: 56, errors: 2 },
        { day: 'Пт', queries: 52, successful: 50, errors: 2 },
        { day: 'Сб', queries: 45, successful: 43, errors: 2 },
        { day: 'Вс', queries: 50, successful: 48, errors: 2 },
      ]
    : agent?.id === 3
    ? [
        { day: 'Пн', active: 22, completed: 152, cancelled: 3, pending: 8 },
        { day: 'Вт', active: 25, completed: 165, cancelled: 2, pending: 12 },
        { day: 'Ср', active: 28, completed: 158, cancelled: 4, pending: 10 },
        { day: 'Чт', active: 30, completed: 172, cancelled: 3, pending: 15 },
        { day: 'Пт', active: 26, completed: 168, cancelled: 2, pending: 11 },
        { day: 'Сб', active: 23, completed: 155, cancelled: 3, pending: 9 },
        { day: 'Вс', active: 24, completed: 160, cancelled: 2, pending: 10 },
      ]
    : [
        { day: 'Пн', documents: 165, accuracy: 94.2, avgTime: 2.5 },
        { day: 'Вт', documents: 182, accuracy: 95.1, avgTime: 2.4 },
        { day: 'Ср', documents: 178, accuracy: 95.8, avgTime: 2.3 },
        { day: 'Чт', documents: 195, accuracy: 96.2, avgTime: 2.2 },
        { day: 'Пт', documents: 210, accuracy: 95.5, avgTime: 2.3 },
        { day: 'Сб', documents: 156, accuracy: 94.8, avgTime: 2.4 },
        { day: 'Вс', documents: 161, accuracy: 95.8, avgTime: 2.3 },
      ];

  // Audit trail data
  const auditData = [
    { id: 1, time: '14.12.2024 15:34:22', user: 'Иванов И.И.', action: 'Согласовано', actionType: 'success', document: 'Договор №2024-456', details: 'Финансовый директор согласовал договор', ip: '192.168.1.45' },
    { id: 2, time: '14.12.2024 15:28:15', user: 'Петрова А.С.', action: 'Изменено', actionType: 'warning', document: 'Счет №789', details: 'Изменена сумма: 450,000 → 475,000 сом', ip: '192.168.1.67' },
    { id: 3, time: '14.12.2024 15:15:08', user: 'AI Document Agent', action: 'Создано', actionType: 'info', document: 'Накладная №1234', details: 'Автоматическая классификация и создание документа', ip: '10.0.0.15' },
    { id: 4, time: '14.12.2024 14:52:33', user: 'Сидоров П.К.', action: 'Согласовано', actionType: 'success', document: 'Акт №567', details: 'Начальник юридического отдела согласовал акт', ip: '192.168.1.89' },
    { id: 5, time: '14.12.2024 14:45:19', user: 'Козлова Е.В.', action: 'Отклонено', actionType: 'error', document: 'Договор №2024-455', details: 'Отклонено с комментарием: неверные реквизиты контрагента', ip: '192.168.1.102' },
    { id: 6, time: '14.12.2024 14:18:56', user: 'Иванов И.И.', action: 'Создано', actionType: 'info', document: 'Счет №788', details: 'Создан новый счет на оплату: сумма 890,000 сом', ip: '192.168.1.45' },
    { id: 7, time: '14.12.2024 14:05:12', user: 'AI Workflow Agent', action: 'Эскалация', actionType: 'warning', document: 'Договор №2024-453', details: 'Автоматическая эскалация при превышении SLA на 2 часа', ip: '10.0.0.18' },
    { id: 8, time: '14.12.2024 14:05:12', user: 'Петрова А.С.', action: 'Согласовано', actionType: 'success', document: 'Спецификация №234', details: 'Коммерческий директор согласовал спецификацию', ip: '192.168.1.67' },
    { id: 9, time: '14.12.2024 13:58:27', user: 'AI Compliance Agent', action: 'Проверка', actionType: 'warning', document: 'Договор №2024-456', details: 'Автоматическая валидация реквизитов - пройдена', ip: '10.0.0.22' },
    { id: 10, time: '14.12.2024 13:42:09', user: 'Сидоров П.К.', action: 'Создано', actionType: 'info', document: 'Договор №2024-457', details: 'Создан договор поставки на сумму 2,100,000 сом', ip: '192.168.1.89' },
    { id: 11, time: '14.12.2024 13:25:33', user: 'Козлова Е.В.', action: 'Изменено', actionType: 'warning', document: 'Накладная №1233', details: 'Обновлены данные о количестве товара', ip: '192.168.1.102' },
    { id: 12, time: '14.12.2024 13:12:45', user: 'AI Integration Agent', action: 'Синхронизация', actionType: 'info', document: '47 документов', details: 'Успешная синхронизация справочника с 1С', ip: '10.0.0.25' },
    { id: 13, time: '14.12.2024 12:58:19', user: 'Иванов И.И.', action: 'Согласовано', actionType: 'success', document: 'Счет №787', details: 'Финансовый директор согласовал счет', ip: '192.168.1.45' },
    { id: 14, time: '14.12.2024 12:43:52', user: 'Петрова А.С.', action: 'Удалено', actionType: 'error', document: 'Черновик договора', details: 'Удален черновик (дубликат документа №2024-456)', ip: '192.168.1.67' },
    { id: 15, time: '14.12.2024 12:28:07', user: 'AI Document Agent', action: 'Обработано', actionType: 'info', document: '15 документов', details: 'Автоматическая обработка входящих документов', ip: '10.0.0.15' },
  ];

  // Filter audit data
  const filteredAuditData = auditData.filter(item => {
    const actionMatch = auditActionFilter === 'all' || item.action === auditActionFilter;
    const userMatch = auditUserFilter === 'all' || item.user === auditUserFilter;
    const docTypeMatch = auditDocTypeFilter === 'all' || item.document.includes(auditDocTypeFilter);
    return actionMatch && userMatch && docTypeMatch;
  });

  // Integration logs data for Agent 6
  const allLogs = [
    { time: '2024-12-14 15:42:18', level: 'SUCCESS', system: '1C', message: 'Синхронизация справочника "Контрагенты" завершена', details: '+ обработано: 47 записей, добавлено: 3, обновлено: 12, пропущено: 32\n+ Время выполнения: 2.3 сек' },
    { time: '2024-12-14 15:37:05', level: 'SUCCESS', system: '1C', message: 'Загрузка документов "Поступление товаров"', details: '+ Получено: 23 документа, новых: 5, обновлено: 18\n+ Статусы обновлены в AI-СЭД' },
    { time: '2024-12-14 15:28:33', level: 'SUCCESS', system: 'ЭСФ', message: 'Отправка электронных счетов-фактур', details: '+ Подготовлено к отправке: 12 ЭСФ\n+ AI-валидация пройдена: 12/12\n+ Отправлено успешно: 12/12\n+ Получено подтверждение от ГНС КР' },
    { time: '2024-12-14 15:15:21', level: 'SUCCESS', system: 'ЭТТН', message: 'Получение новых товарно-транспортных накладных', details: '+ Получено 8 новых ЭТТН\n+ AI-сопоставление с документами приемки: 8/8 успешно\n+ Расхождений не обнаружено' },
    { time: '2024-12-14 14:58:45', level: 'INFO', system: '1C', message: 'Начата синхронизация документов "Счет на оплату"', details: '+ Запрос к OData API: /odata/standard.odata/Document_СчетНаОплату\n+ Период: с 01.12.2024 по 14.12.2024' },
    { time: '2024-12-14 14:42:12', level: 'SUCCESS', system: 'ЭСФ', message: 'Получено 34 входящих ЭСФ от контрагентов', details: '+ AI-валидация: корректность подписей проверена\n+ Сопоставлено с договорами и накладными\n+ Обнаружено 2 несоответствия, отправлены уведомления' },
    { time: '2024-12-14 14:25:33', level: 'WARNING', system: '1C', message: 'Замедление ответа API', details: '+ Среднее время ответа: 5.2 сек (обычно 1.1 сек)\n+ Возможна высокая нагрузка на сервер 1С\n+ Повтор операции через 30 сек' },
    { time: '2024-12-14 14:12:05', level: 'SUCCESS', system: 'ЭТТН', message: 'Подтверждение получения ЭТТН отправлено', details: '+ ID накладных: ETTN-2024-12345, ETTN-2024-12346\n+ Статус: принято ГНС КР' },
  ];

  // Filter logs based on selected filters
  const filteredLogs = allLogs.filter(log => {
    const systemMatch = logSystemFilter === 'all' || log.system === logSystemFilter;
    const levelMatch = logLevelFilter === 'all' || log.level === logLevelFilter;
    return systemMatch && levelMatch;
  });

  const breadcrumbs = [
    { label: locationState?.fromLabel || 'AI Агенты', href: locationState?.fromPath || '/agents' },
    { label: agent.name }
  ];

  return (
    <Layout
      title={agent.name}
      breadcrumbs={breadcrumbs}
      showBackButton
    >

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {agent?.id === 2 ? (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Среднее время ответа</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.avgTime.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingDownOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.avgTime.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Всего запросов</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.total.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.total.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Релевантность</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.relevance.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.relevance.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Индекс документов</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.index.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.index.change}</span>
              </div>
            </Card>
          </>
        ) : agent?.id === 3 ? (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Активные маршруты</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.active.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.active.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Завершено за неделю</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.completed.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.completed.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Среднее время</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.avgTime.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingDownOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.avgTime.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Эскалации</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.escalations.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingDownOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.escalations.change}</span>
              </div>
            </Card>
          </>
        ) : agent?.id === 4 ? (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Проверено сегодня</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.checked.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.checked.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Нарушений выявлено</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.violations.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <CheckCircleOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.violations.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Compliance Score</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.compliance.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.compliance.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Истекающие договоры</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.expiring.value}</p>
              <div className="flex items-center space-x-1 text-orange-600">
                <AccessTimeOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.expiring.change}</span>
              </div>
            </Card>
          </>
        ) : agent?.id === 5 ? (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Всего прогнозов</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.forecasts.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.forecasts.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Точность прогнозов</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.accuracy.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.accuracy.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Активных моделей</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.models.value}</p>
              <div className="flex items-center space-x-1 text-blue-600">
                <BarChartOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.models.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Insights за неделю</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.insights.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.insights.change}</span>
              </div>
            </Card>
          </>
        ) : agent?.id === 6 ? (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Активных интеграций</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.active.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <CheckCircleOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.active.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Uptime</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.uptime.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.uptime.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Синхронизаций сегодня</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.syncsToday.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.syncsToday.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Ошибок за 24ч</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.errors24h.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <CheckCircleOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.errors24h.change}</span>
              </div>
            </Card>
          </>
        ) : (
          <>
            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Точность классификации</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.accuracy.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.accuracy.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Обработано документов</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.processed.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUpOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.processed.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Среднее время обработки</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.avgTime.value}</p>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingDownOutlined sx={{ fontSize: 16 }} />
                <span className="text-xs font-medium">{metrics.avgTime.change}</span>
              </div>
            </Card>

            <Card>
              <p className="text-xs font-medium text-slate-600 uppercase mb-2">Ошибки обработки</p>
              <p className="text-3xl font-bold text-slate-900 mb-2">{metrics.errors.value}</p>
              <div className="flex items-center space-x-1 text-slate-600">
                <span className="text-xs font-medium">{metrics.errors.change}</span>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 mb-6 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('monitoring')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'monitoring'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Мониторинг
        </button>
        {agent?.id === 3 && (
          <button
            onClick={() => setActiveTab('routes')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'routes'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Активные маршруты
          </button>
        )}
        {agent?.id === 2 && (
          <button
            onClick={() => setActiveTab('popular')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'popular'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Популярные запросы
          </button>
        )}
        {agent?.id === 4 && (
          <>
            <button
              onClick={() => setActiveTab('rules')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'rules'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Правила и политики
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'audit'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Аудит
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'reports'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Отчеты
            </button>
          </>
        )}
        {agent?.id === 5 && (
          <>
            <button
              onClick={() => setActiveTab('forecasts')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'forecasts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Прогнозы
            </button>
            <button
              onClick={() => setActiveTab('insights')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'insights'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Инсайты
            </button>
            <button
              onClick={() => setActiveTab('models')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'models'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Модели ML
            </button>
          </>
        )}
        {agent?.id === 6 && (
          <>
            <button
              onClick={() => setActiveTab('connections')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'connections'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Подключения
            </button>
            <button
              onClick={() => setActiveTab('sync')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'sync'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Синхронизация
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'logs'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Логи
            </button>
          </>
        )}
        {agent?.id !== 2 && agent?.id !== 3 && agent?.id !== 4 && agent?.id !== 5 && agent?.id !== 6 && (
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'logs'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Логи активности
          </button>
        )}
        {agent?.id !== 4 && agent?.id !== 5 && agent?.id !== 6 && (
          <>
            <button
              onClick={() => setActiveTab('config')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'config'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Конфигурация
            </button>
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'performance'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Производительность
            </button>
          </>
        )}
      </div>

      {/* Content */}
      {activeTab === 'monitoring' ? (
        agent?.id === 4 ? (
          <div className="grid grid-cols-2 gap-6 items-stretch">
          {/* Left Column - Automated Checks and Statistics */}
          <div className="flex flex-col gap-6">
            {/* Automated Checks */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Автоматические проверки</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Проверка реквизитов</p>
                      <p className="text-xs text-slate-600">Все документы содержат обязательные поля</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">✓ Пройдено</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Валидация подписей</p>
                      <p className="text-xs text-slate-600">127 документов с корректными ЭЦП</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">✓ Пройдено</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Контроль сроков</p>
                      <p className="text-xs text-slate-600">Все документы согласованы в установленные сроки</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">✓ Пройдено</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Проверка дубликатов</p>
                      <p className="text-xs text-slate-600">Повторяющиеся документы не обнаружены</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">✓ Пройдено</span>
                </div>
              </div>
            </Card>

            {/* Statistics */}
            <Card className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Статистика проверок</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Всего проверок за месяц</p>
                  <p className="text-3xl font-bold text-slate-900">2,847</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Среднее время проверки</p>
                  <p className="text-3xl font-bold text-slate-900">1.2с</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Успешных проверок</p>
                  <p className="text-3xl font-bold text-green-600">100%</p>
                </div>
                <div className="border-2 border-blue-500 rounded-lg p-4 bg-blue-50 border-dashed">
                  <p className="text-xs text-slate-600 mb-1">Автоматизация</p>
                  <p className="text-3xl font-bold text-blue-600">95%</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Alerts and Compliance */}
          <div className="flex flex-col gap-6">
            {/* Alerts */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Уведомления и алерты</h3>
              <div className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start space-x-3">
                    <InfoOutlined sx={{ fontSize: 20 }} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">Истекает срок договора</p>
                      <p className="text-xs text-slate-600 mb-2">
                        Договор поставки №2024-123 с Газпромнефть истекает через 28 дней
                      </p>
                      <p className="text-xs text-blue-600 font-medium">2 часа назад</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start space-x-3">
                    <InfoOutlined sx={{ fontSize: 20 }} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">Требуется продление лицензии</p>
                      <p className="text-xs text-slate-600 mb-2">
                        Лицензия на расходомер нефтепродуктов истекает 15.02.2025
                      </p>
                      <p className="text-xs text-blue-600 font-medium">5 часов назад</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start space-x-3">
                    <InfoOutlined sx={{ fontSize: 20 }} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">Плановая проверка</p>
                      <p className="text-xs text-slate-600 mb-2">
                        Через 3 дня запланирована проверка всех договоров на Q4 2024
                      </p>
                      <p className="text-xs text-blue-600 font-medium">Вчера</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Compliance by Categories */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Compliance по категориям</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-900">Договоры и контракты</p>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-600">✓ Соответствует</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-900">Финансовые документы</p>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-600">✓ Соответствует</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-900">Лицензии и разрешения</p>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-600">✓ Соответствует</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-900">Товарно-транспортные накладные</p>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-600">✓ Соответствует</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-900">Электронные подписи</p>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-600">✓ Соответствует</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
        ) : agent?.id === 5 ? (
          <div className="grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="grid grid-rows-2 gap-6">
            {/* Текущие прогнозы */}
            <Card className="h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Текущие прогнозы</h3>
              <div className="space-y-4">
                {/* Прогноз 1 */}
                <div className="p-4 bg-white rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Срок согласования договора №2024-456</p>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">89% надежность</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">Прогноз на основе анализа 2,847 аналогичных документов</p>
                  <p className="text-xl font-bold text-blue-600">2.1 дня</p>
                </div>

                {/* Прогноз 2 */}
                <div className="p-4 bg-white rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Пиковая нагрузка на систему</p>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">92% надежность</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">Конец квартала - ожидается увеличение на 40%</p>
                  <p className="text-xl font-bold text-blue-600">18-20 декабря</p>
                </div>

                {/* Прогноз 3 */}
                <div className="p-4 bg-white rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Задержка согласования счета №789</p>
                    <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-medium rounded">76% надежность</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">Риск превышения SLA на 3д для текущего согласующего</p>
                  <p className="text-xl font-bold text-blue-600">15% риск</p>
                </div>
              </div>
            </Card>

            {/* Тренд производительности */}
            <Card className="h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Тренд производительности</h3>
              <p className="text-xs text-slate-500 mb-4">📊 График: Среднее время согласования за 30 дней</p>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={[
                  { day: '1', time: 2.5 },
                  { day: '5', time: 2.3 },
                  { day: '10', time: 2.4 },
                  { day: '15', time: 2.1 },
                  { day: '20', time: 2.0 },
                  { day: '25', time: 1.9 },
                  { day: '30', time: 2.1 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="day" stroke="#64748B" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748B" style={{ fontSize: '12px' }} domain={[0, 3]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="time" stroke="#3B82F6" strokeWidth={2} name="Дней" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Right Column */}
          <div className="grid grid-rows-2 gap-6">
            {/* Выявленные узкие места */}
            <Card className="h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Выявленные узкие места</h3>
              <div className="space-y-3">
                {/* Узкое место 1 */}
                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Иванов И.И. - Финансовый директор</p>
                    <span className="px-2 py-0.5 bg-orange-200 text-orange-800 text-xs font-medium rounded">Средний</span>
                  </div>
                  <p className="text-xs text-slate-600">2х документа в очереди, среднее время ответа увеличилось на 40%. Рекомендация: делегировать часть задач заместителю.</p>
                </div>

                {/* Узкое место 2 */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Юридический отдел - договоры</p>
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-xs font-medium rounded">Низкая</span>
                  </div>
                  <p className="text-xs text-slate-600">Накопление договоров в конце квартала. Прогноз: через 3 дня очередь увеличится на 35%</p>
                </div>

                {/* Узкое место 3 */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-900">Интеграция с 1С - синхронизация</p>
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-xs font-medium rounded">Низкая</span>
                  </div>
                  <p className="text-xs text-slate-600">Периодические задержки синхронизации в часы пик (14:00-16:00). Рекомендация: оптимизация расписания.</p>
                </div>
              </div>
            </Card>

            {/* AI Инсайты */}
            <Card className="h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-4">AI Инсайты</h3>
              <div className="space-y-3">
                {/* Инсайт 1 */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Оптимизация маршрутов</p>
                  <p className="text-xs text-slate-600">Анализ показывает: что параллельное согласование в юридическом отделе может сократить время обработки до 1.2 дня.</p>
                </div>

                {/* Инсайт 2 */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Автоматизация увеличилась</p>
                  <p className="text-xs text-slate-600">За последний месяц коэффициент автоматизации вырос с 82% до 87%. ML-модели стали точнее на 5%</p>
                </div>

                {/* Инсайт 3 */}
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Сезонность документооборота</p>
                  <p className="text-xs text-slate-600">Обнаружена закономерность: пик загрузки приходится на 18-25 числа каждого месяца. Рекомендуется превентивное планирование ресурсов.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
        ) : agent?.id === 6 ? (
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Integration Status */}
            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Статус интеграций</h3>
                <div className="space-y-6">
                  {/* Integration 1: 1С */}
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center flex-shrink-0">
                          <StorageOutlined sx={{ fontSize: 20 }} className="text-white" />
                        </div>
                        <div>
                          <p className="text-base font-bold text-slate-900">1С: Бухгалтерия 8.3</p>
                          <p className="text-sm text-slate-600">Синхронизация справочников и документов</p>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                        <span>Онлайн</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Uptime</p>
                        <p className="text-2xl font-bold text-green-600">99.8%</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Синхр. сегодня</p>
                        <p className="text-2xl font-bold text-blue-600">1,847</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Последняя</p>
                        <p className="text-2xl font-bold text-blue-600">2 мин</p>
                      </div>
                    </div>
                  </div>

                  {/* Integration 2: ЭСФ */}
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <DescriptionOutlined sx={{ fontSize: 20 }} className="text-white" />
                        </div>
                        <div>
                          <p className="text-base font-bold text-slate-900">ЭСФ (Налоговая КР)</p>
                          <p className="text-sm text-slate-600">Электронные счета-фактуры</p>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                        <span>Онлайн</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Uptime</p>
                        <p className="text-2xl font-bold text-green-600">99.5%</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Отправлено</p>
                        <p className="text-2xl font-bold text-blue-600">342</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Получено</p>
                        <p className="text-2xl font-bold text-blue-600">289</p>
                      </div>
                    </div>
                  </div>

                  {/* Integration 3: ЭТТН */}
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <DescriptionOutlined sx={{ fontSize: 20 }} className="text-white" />
                        </div>
                        <div>
                          <p className="text-base font-bold text-slate-900">ЭТТН (ГНС КР)</p>
                          <p className="text-sm text-slate-600">Электронные товарно-транспортные накладные</p>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                        <span>Онлайн</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Uptime</p>
                        <p className="text-2xl font-bold text-green-600">99.9%</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Получено</p>
                        <p className="text-2xl font-bold text-blue-600">156</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Сопоставлено</p>
                        <p className="text-2xl font-bold text-blue-600">152</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Recent Synchronizations */}
            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Последние синхронизации</h3>
                <div className="space-y-3">
                  {/* Sync Log 1 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">15:42:18 • 1С Бухгалтерия</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Синхронизировано 47 записей справочника "Контрагенты"</p>
                  </div>

                  {/* Sync Log 2 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">15:37:05 • 1С Бухгалтерия</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Загружено 23 документа "Поступление товаров"</p>
                  </div>

                  {/* Sync Log 3 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">15:28:33 • ЭСФ</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Отправлено 12 электронных счетов-фактур</p>
                  </div>

                  {/* Sync Log 4 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">15:15:21 • ЭТТН</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Получено 8 накладных, сопоставлено с документами приемки</p>
                  </div>

                  {/* Sync Log 5 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">14:58:45 • 1С Бухгалтерия</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Синхронизировано 156 документов "Счет на оплату"</p>
                  </div>

                  {/* Sync Log 6 */}
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-900">14:42:12 • ЭСФ</p>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                        <span>✓</span>
                        <span>Успешно</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Получено 34 ЭСФ от контрагентов, проведена AI-валидация</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Chart */}
          <div className="col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900">
                  {agent?.id === 2 ? 'Запросы за 7 дней' : agent?.id === 3 ? 'Маршруты за 7 дней' : 'Производительность за 7 дней'}
                </h3>
                {agent?.id === 2 ? (
                  <p className="text-xs text-slate-500">Линейный график: 40-60 запросов/день</p>
                ) : agent?.id === 3 ? (
                  <p className="text-xs text-slate-500">График активных и завершенных маршрутов<br/>Активные: 20-30 / Завершено: 150-180</p>
                ) : (
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-600 rounded"></div>
                      <span className="text-slate-600">Документы</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-600 rounded"></div>
                      <span className="text-slate-600">Точность %</span>
                    </div>
                  </div>
                )}
              </div>
              <ResponsiveContainer width="100%" height={320}>
                {agent?.id === 2 ? (
                  <LineChart data={performanceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="day"
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                      domain={[0, 60]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="queries"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ fill: '#3B82F6', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Запросы"
                    />
                    <Line
                      type="monotone"
                      dataKey="successful"
                      stroke="#22C55E"
                      strokeWidth={2}
                      dot={{ fill: '#22C55E', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Успешные"
                    />
                    <Line
                      type="monotone"
                      dataKey="errors"
                      stroke="#EF4444"
                      strokeWidth={2}
                      dot={{ fill: '#EF4444', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Ошибки"
                    />
                  </LineChart>
                ) : agent?.id === 3 ? (
                  <LineChart data={performanceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="day"
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                      domain={[0, 180]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="active"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ fill: '#3B82F6', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Активные"
                    />
                    <Line
                      type="monotone"
                      dataKey="completed"
                      stroke="#22C55E"
                      strokeWidth={2}
                      dot={{ fill: '#22C55E', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Завершено"
                    />
                    <Line
                      type="monotone"
                      dataKey="cancelled"
                      stroke="#EF4444"
                      strokeWidth={2}
                      dot={{ fill: '#EF4444', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Отменено"
                    />
                    <Line
                      type="monotone"
                      dataKey="pending"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      dot={{ fill: '#F59E0B', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="В ожидании"
                    />
                  </LineChart>
                ) : (
                  <LineChart data={performanceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="day"
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      yAxisId="left"
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      domain={[90, 100]}
                      stroke="#64748B"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="documents"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ fill: '#3B82F6', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Обработано документов"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#22C55E"
                      strokeWidth={2}
                      dot={{ fill: '#22C55E', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Точность (%)"
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
              {agent?.id === 2 && (
                <div className="flex items-center justify-center space-x-6 mt-4 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="text-slate-600">Запросы</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <span className="text-slate-600">Успешные</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                    <span className="text-slate-600">Ошибки</span>
                  </div>
                </div>
              )}
              {agent?.id === 3 && (
                <div className="flex items-center justify-center space-x-6 mt-4 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="text-slate-600">Активные</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <span className="text-slate-600">Завершено</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                    <span className="text-slate-600">Отменено</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-slate-600">В ожидании</span>
                  </div>
                </div>
              )}
            </Card>

            {/* Recent Documents or Queries */}
            <Card className="mt-6">
              <h3 className="text-sm font-bold text-slate-900 mb-4">
                {agent?.id === 2 ? 'Последние запросы' : agent?.id === 3 ? 'Активные маршруты (последние 5)' : 'Последние обработанные документы'}
              </h3>
              <div className="space-y-3">
                {agent?.id === 2 ? (
                  recentQueries.map((query) => (
                    <div
                      key={query.id}
                      className="p-4 bg-slate-50 rounded-lg border-l-4 border-blue-600 hover:bg-slate-100 transition-colors"
                    >
                      <p className="text-sm font-semibold text-slate-900 mb-2">&quot;{query.query}&quot;</p>
                      <p className="text-xs text-slate-600">
                        {query.time} • {query.docs} • Релевантность {query.relevance} • {query.ago}
                      </p>
                    </div>
                  ))
                ) : agent?.id === 3 ? (
                  activeRoutes.map((route) => (
                    <div
                      key={route.id}
                      className="p-4 bg-slate-50 rounded-lg border-l-4 border-blue-600 hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-semibold text-slate-900">{route.doc}</p>
                        <Badge variant={route.status === 'active' ? 'info' : 'success'}>
                          {route.status === 'active' ? 'АКТИВНЫЙ' : 'ЗАВЕРШЕН'}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-slate-600">
                        <span>📄 {route.type}</span>
                        <span>👤 {route.stage}</span>
                        <span>⏱ {route.time}</span>
                        <span className="flex items-center space-x-1">
                          <CheckCircleOutlined sx={{ fontSize: 12 }} className="text-green-600" />
                          <span>{route.approver}</span>
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  recentDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-600">{doc.type} • {doc.action} • {doc.time}</p>
                      </div>
                      <Badge
                        variant={
                          doc.status === 'success'
                            ? 'success'
                            : doc.status === 'warning'
                            ? 'warning'
                            : 'error'
                        }
                      >
                        {doc.status === 'success' ? 'УСПЕШНО' : doc.status === 'warning' ? 'ПРОВЕРКА' : 'ОШИБКА'}
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Right Column - Quick Settings */}
          <div>
            <Card>
              <h3 className="text-sm font-bold text-slate-900 mb-4">Быстрые настройки</h3>
              <div className="space-y-4">
                {agent?.id === 2 ? (
                  <>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Семантический поиск</p>
                        <p className="text-xs text-slate-600">Векторный поиск по документам</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Генерация ответов</p>
                        <p className="text-xs text-slate-600">LLM для формулировки ответов</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Цитирование источников</p>
                        <p className="text-xs text-slate-600">Ссылки на исходные документы</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>
                  </>
                ) : agent?.id === 3 ? (
                  <>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Авто-маршрутизация</p>
                        <p className="text-xs text-slate-600">Выбор оптимального маршрута</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Динамическая адаптация</p>
                        <p className="text-xs text-slate-600">Изменение маршрута при необходимости</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Авто-делегирование</p>
                        <p className="text-xs text-slate-600">При отсутствии согласующего</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Автоматическая обработка</p>
                        <p className="text-xs text-slate-600">Обрабатывать входящие документы автоматически</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">OCR для сканов</p>
                        <p className="text-xs text-slate-600">Распознавание текста изображений</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Умная классификация</p>
                        <p className="text-xs text-slate-600">ML-модель для автоопределения типов</p>
                      </div>
                      <input type="checkbox" defaultChecked className="toggle-switch" />
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        </div>
        )
      ) : null}

      {activeTab === 'popular' && agent?.id === 2 && (
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">ТОП-10 популярных запросов за неделю</h3>
          <div className="space-y-4">
            {popularQueries.map((item) => (
              <div
                key={item.rank}
                className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg border-l-4 border-blue-600 hover:bg-slate-100 transition-colors"
              >
                {/* Rank Number */}
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {item.rank}
                </div>

                {/* Query Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 mb-2">&quot;{item.query}&quot;</p>
                  <div className="flex items-center space-x-4 text-xs text-slate-600">
                    <div className="flex items-center space-x-1">
                      <SearchOutlined sx={{ fontSize: 14 }} />
                      <span>{item.count} запросов</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <AccessTimeOutlined sx={{ fontSize: 14 }} />
                      <span>Сред. {item.avgTime}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircleOutlined sx={{ fontSize: 14 }} />
                      <span>Релевантность {item.relevance}</span>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="flex-shrink-0">
                  <Badge
                    variant={
                      item.category === 'Договоры'
                        ? 'info'
                        : item.category === 'Счета'
                        ? 'success'
                        : 'warning'
                    }
                  >
                    {item.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'routes' && agent?.id === 3 && (
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">Все активные маршруты (24)</h3>
          <div className="space-y-4">
            {allActiveRoutes.map((route) => (
              <div
                key={route.id}
                className="p-4 bg-white border border-slate-200 rounded-lg hover:shadow-md transition-shadow"
              >
                {/* Document Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1">{route.doc}</h4>
                    <p className="text-xs text-slate-600">
                      {route.company} • {route.type} • {route.time}
                    </p>
                  </div>
                  <Badge variant={route.status === 'active' ? 'info' : 'warning'}>
                    {route.status === 'active' ? 'АКТИВНЫЙ' : 'ЗАДЕРЖКА'}
                  </Badge>
                </div>

                {/* Progress Info */}
                <p className="text-sm text-slate-700 mb-3">
                  Этап {route.currentStage} из {route.totalStages} • {route.progress}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                  <div
                    className={`h-2 rounded-full ${route.status === 'delayed' ? 'bg-orange-500' : 'bg-blue-600'}`}
                    style={{ width: `${(route.currentStage / route.totalStages) * 100}%` }}
                  ></div>
                </div>

                {/* Stages */}
                <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                  {route.stages.map((stage, idx) => (
                    <button
                      key={idx}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        stage.completed
                          ? 'bg-green-50 border-green-600 text-green-700'
                          : stage.current
                          ? 'bg-blue-50 border-blue-600 text-blue-700'
                          : 'bg-slate-50 border-slate-300 text-slate-600'
                      }`}
                    >
                      {stage.completed && '✓ '}
                      {stage.current && '→ '}
                      {stage.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'config' && (
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column - Basic Settings */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Основные настройки</h3>
            <div className="space-y-4">
              {agent?.id === 2 ? (
                <>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Семантический поиск</p>
                      <p className="text-xs text-slate-600">Векторный поиск по документам</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Генерация ответов</p>
                      <p className="text-xs text-slate-600">LLM для формулировки ответов</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Цитирование источников</p>
                      <p className="text-xs text-slate-600">Ссылки на исходные документы</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Graph RAG</p>
                      <p className="text-xs text-slate-600">Поиск связей между документами</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Саммаризация</p>
                      <p className="text-xs text-slate-600">Краткое изложение документов</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Контекстные подсказки</p>
                      <p className="text-xs text-slate-600">Подсказки при создании документов</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>
                </>
              ) : agent?.id === 3 ? (
                <>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Авто-маршрутизация</p>
                      <p className="text-xs text-slate-600">Выбор оптимального маршрута автоматически</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Динамическая адаптация</p>
                      <p className="text-xs text-slate-600">Изменение маршрута при изменении условий</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Авто-делегирование</p>
                      <p className="text-xs text-slate-600">При отсутствии согласующего лица</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Эскалация при SLA</p>
                      <p className="text-xs text-slate-600">Уведомление руководителя до нарушения</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Самообучение</p>
                      <p className="text-xs text-slate-600">ML-оптимизация на исторических данных</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Параллельное согласование</p>
                      <p className="text-xs text-slate-600">Несколько согласующих одновременно</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Автоматическая обработка</p>
                      <p className="text-xs text-slate-600">Обрабатывать входящие документы автоматически</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">OCR для сканов</p>
                      <p className="text-xs text-slate-600">Распознавание текста на изображениях и PDF</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Умная классификация</p>
                      <p className="text-xs text-slate-600">ML-модель для автоопределения типов документов</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Извлечение данных</p>
                      <p className="text-xs text-slate-600">Автоматическое заполнение полей документа</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Валидация документов</p>
                      <p className="text-xs text-slate-600">Проверка полноты и корректности данных</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Определение связей</p>
                      <p className="text-xs text-slate-600">Поиск связанных документов в системе</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Распознавание печатей</p>
                      <p className="text-xs text-slate-600">Детекция и верификация печатей и подписей</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Уведомления об ошибках</p>
                      <p className="text-xs text-slate-600">Отправка уведомлений при сбоях обработки</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle-switch" />
                  </div>
                </>
              )}
            </div>
          </Card>

          {/* Right Column - AI Models & Limits */}
          <div className="space-y-6">
            {/* AI Models Section */}
            {agent?.id === 3 ? (
              <Card>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Правила маршрутизации</h3>
                <div className="space-y-4">
                  {/* Rule 1 */}
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-bold text-slate-900">Договоры &gt; 10 млн ₽</h4>
                      <Badge variant="success" size="sm">АКТИВНО</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Обязательное согласование Генеральным директором</p>
                    <div className="bg-slate-50 p-2 rounded text-xs text-slate-700 font-mono">
                      IF сумма &gt; 10000000 THEN добавить_этап("Генеральный директор")
                    </div>
                  </div>

                  {/* Rule 2 */}
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-bold text-slate-900">Новые контрагенты</h4>
                      <Badge variant="success" size="sm">АКТИВНО</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Проверка службой безопасности</p>
                    <div className="bg-slate-50 p-2 rounded text-xs text-slate-700 font-mono">
                      IF контрагент.новый == true THEN добавить_этап("Служба безопасности")
                    </div>
                  </div>

                  {/* Rule 3 */}
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-bold text-slate-900">Срочные документы</h4>
                      <Badge variant="success" size="sm">АКТИВНО</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Сокращенный маршрут с уведомлениями</p>
                    <div className="bg-slate-50 p-2 rounded text-xs text-slate-700 font-mono">
                      IF приоритет == "срочно" THEN сократить_маршрут AND уведомить_всех()
                    </div>
                  </div>

                  {/* Rule 4 */}
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-bold text-slate-900">Повторные договоры</h4>
                      <Badge variant="success" size="sm">АКТИВНО</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Упрощенное согласование для проверенных партнеров</p>
                    <div className="bg-slate-50 p-2 rounded text-xs text-slate-700 font-mono">
                      IF контрагент.история &gt; 5 AND оценка &gt;= 4 THEN упростить_маршрут()
                    </div>
                  </div>
                </div>
              </Card>
            ) : agent?.id === 2 ? (
              <Card>
                <h3 className="text-lg font-bold text-slate-900 mb-6">AI-модели RAG</h3>
                <div className="space-y-4">
                  {/* Embedding Model */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">Embedding Model</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">multilingual-e5-large</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Размерность:</span> 1024</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Языков:</span> Русский, Английский</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Документов:</span> 15,247 проиндексировано</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelReindex('Embedding Model', 'e5-large', 'embedding')}>Переиндексировать</Button>
                  </div>

                  {/* LLM for Generation */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">LLM для генерации</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">GPT-4 Turbo</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Контекст:</span> 128К токенов</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Temperature:</span> 0.3</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Запросов:</span> 342 за неделю</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelConfigure('LLM для генерации', 'GPT-4 Turbo', 'llm')}>Настроить</Button>
                  </div>

                  {/* Vector Database */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">Vector Database</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Pinecone</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Индекс:</span> production-v2</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Размер:</span> 2.4 ГБ</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Latency:</span> ~150ms</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelOptimize('Vector Database', 'Pinecone v2', 'vector')}>Оптимизировать</Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card>
                <h3 className="text-lg font-bold text-slate-900 mb-6">AI-модели</h3>
                <div className="space-y-4">
                  {/* Classification Model */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">Классификация документов</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">v2.6.1 • обновлено 12.12.2024</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Точность:</span> 95.8%</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Категорий:</span> 24</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Обработано:</span> 1,247 документов</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelUpdate('Классификация документов', 'v2.6.1', 'classification')}>Обновить модель</Button>
                  </div>

                  {/* OCR Engine */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">OCR Engine</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">Tesseract + Custom Model</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Точность:</span> 98.2%</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Языки:</span> Русский, Английский</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">DPI мин.:</span> 150</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelConfigure('OCR Engine', 'Tesseract + Custom', 'ocr')}>Настроить</Button>
                  </div>

                  {/* Data Extraction */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-bold text-slate-900">Извлечение данных</h4>
                      <Badge variant="success" size="sm">АКТИВНА</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">v1.8.3 • NER Model</p>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-slate-600"><span className="font-semibold">Точность:</span> 92.5%</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Полей:</span> 45+ типов данных</p>
                      <p className="text-xs text-slate-600"><span className="font-semibold">Confidence:</span> ≥85%</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleModelTrain('Извлечение данных', 'v1.8.3', 'extraction')}>Дообучить модель</Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {activeTab === 'performance' && (
        <div className="space-y-6">
          {/* Top Section - System Metrics and Performance by Type */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left - System Metrics */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-6">Системные метрики</h3>
              <div className="space-y-6">
                {agent?.id === 2 ? (
                  <>
                    {/* Average Response Time */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Среднее время ответа</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">2.1с</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingDownOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">-0.3с за неделю</span>
                      </div>
                    </div>

                    {/* Throughput */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Пропускная способность</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">160 зап/ч</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">+20 за месяц</span>
                      </div>
                    </div>

                    {/* GPU Usage */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Использование GPU</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">35%</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">Оптимально</span>
                      </div>
                    </div>

                    {/* Vector Search Latency */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Latency векторного поиска</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">150ms</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingDownOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">-20ms за неделю</span>
                      </div>
                    </div>
                  </>
                ) : agent?.id === 3 ? (
                  <>
                    {/* Average Approval Time */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Среднее время согласования</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">1.8 дня</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingDownOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">-0.3 дня за неделю</span>
                      </div>
                    </div>

                    {/* Throughput */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Пропускная способность</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">22 док/день</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">+3 доз/день</span>
                      </div>
                    </div>

                    {/* Automation Coefficient */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Коэффициент автоматизации</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">87%</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">+5% за месяц</span>
                      </div>
                    </div>

                    {/* Time per Stage */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Время на этап</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">0.4 дня</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingDownOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">-0.1 дня оптимизация</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Average Processing Time */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Среднее время обработки</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">2.3с</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingDownOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">-0.4с за неделю (улучшение)</span>
                      </div>
                    </div>

                    {/* Throughput */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Пропускная способность</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">450 док/ч</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">+50 док/ч за месяц</span>
                      </div>
                    </div>

                    {/* CPU Usage */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Использование CPU</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">42%</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">Оптимальный уровень</span>
                      </div>
                    </div>

                    {/* RAM Usage */}
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Использование RAM</p>
                      <p className="text-3xl font-bold text-slate-900 mb-1">3.2 ГБ</p>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUpOutlined sx={{ fontSize: 14 }} />
                        <span className="text-xs font-medium">Из 8 ГБ доступно</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>

            {/* Right - Performance by Type */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-6">
                {agent?.id === 2 ? 'По типам запросов' : agent?.id === 3 ? 'По типам документов' : 'Производительность по типам'}
              </h3>
              <div className="space-y-5">
                {agent?.id === 2 ? (
                  <>
                    {/* Document Search */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Поиск документов</p>
                        <p className="text-sm font-semibold text-blue-600">1.8с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>

                    {/* Q&A */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Вопрос-ответ</p>
                        <p className="text-sm font-semibold text-blue-600">2.5с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '62.5%' }}></div>
                      </div>
                    </div>

                    {/* Summarization */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Саммаризация</p>
                        <p className="text-sm font-semibold text-blue-600">3.2с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>

                    {/* Comparison */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Сравнение</p>
                        <p className="text-sm font-semibold text-blue-600">4.1с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </>
                ) : agent?.id === 3 ? (
                  <>
                    {/* Contracts */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Договоры</p>
                        <p className="text-sm font-semibold text-blue-600">2.3д</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>

                    {/* Bills */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Счета</p>
                        <p className="text-sm font-semibold text-blue-600">1.2д</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>

                    {/* Invoices */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Накладные</p>
                        <p className="text-sm font-semibold text-blue-600">0.8д</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                    </div>

                    {/* Acts */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Акты</p>
                        <p className="text-sm font-semibold text-blue-600">1.5д</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                      </div>
                    </div>

                    {/* Specifications */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Спецификации</p>
                        <p className="text-sm font-semibold text-blue-600">1.9д</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Contracts */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Договоры</p>
                        <p className="text-sm font-semibold text-blue-600">3.2с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>

                    {/* Invoices */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Накладные</p>
                        <p className="text-sm font-semibold text-blue-600">1.8с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>

                    {/* Bills */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Счета</p>
                        <p className="text-sm font-semibold text-blue-600">1.5с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '37.5%' }}></div>
                      </div>
                    </div>

                    {/* Acts */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Акты</p>
                        <p className="text-sm font-semibold text-blue-600">2.1с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '52.5%' }}></div>
                      </div>
                    </div>

                    {/* Letters */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700">Письма</p>
                        <p className="text-sm font-semibold text-blue-600">0.9с</p>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '22.5%' }}></div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>

          {/* Bottom Section - Statistics */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {agent?.id === 2 ? 'Качество и точность' : agent?.id === 3 ? 'Эффективность маршрутизации' : 'Статистика за последние 24 часа'}
            </h3>
            {agent?.id === 3 ? (
              <div className="grid grid-cols-2 gap-6">
                {/* Successful Routes */}
                <Card className="border-l-4 border-green-500 bg-green-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Успешных маршрутов</p>
                      <p className="text-3xl font-bold text-green-600 mb-2">92%</p>
                      <p className="text-xs text-slate-600">156 из 170 завершены в срок</p>
                    </div>
                  </div>
                </Card>

                {/* Auto-optimization */}
                <Card className="border-l-4 border-blue-500 bg-blue-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUpOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Авто-оптимизация</p>
                      <p className="text-3xl font-bold text-blue-600 mb-2">87%</p>
                      <p className="text-xs text-slate-600">Маршруты адаптируются автоматически</p>
                    </div>
                  </div>
                </Card>

                {/* SLA Delays */}
                <Card className="border-l-4 border-orange-500 bg-orange-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <AccessTimeOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Задержки SLA</p>
                      <p className="text-3xl font-bold text-orange-600 mb-2">8%</p>
                      <p className="text-xs text-slate-600">14 документов превысили сроки</p>
                    </div>
                  </div>
                </Card>

                {/* Route Accuracy */}
                <Card className="border-l-4 border-green-500 bg-green-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <GpsFixedOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Точность выбора маршрута</p>
                      <p className="text-3xl font-bold text-green-600 mb-2">95%</p>
                      <p className="text-xs text-slate-600">AI выбирает оптимальный маршрут</p>
                    </div>
                  </div>
                </Card>
              </div>
            ) : agent?.id === 2 ? (
              <div className="grid grid-cols-2 gap-6">
                {/* Relevance */}
                <Card className="border-l-4 border-green-500 bg-green-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Релевантность ответов</p>
                      <p className="text-3xl font-bold text-green-600 mb-2">87.3%</p>
                      <p className="text-xs text-slate-600">По оценкам пользователей за 30 дней</p>
                    </div>
                  </div>
                </Card>

                {/* Citation Accuracy */}
                <Card className="border-l-4 border-green-500 bg-green-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircleOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Точность цитирования</p>
                      <p className="text-3xl font-bold text-green-600 mb-2">94.5%</p>
                      <p className="text-xs text-slate-600">Корректные ссылки на источники</p>
                    </div>
                  </div>
                </Card>

                {/* No Results */}
                <Card className="border-l-4 border-orange-500 bg-orange-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">⚠</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Запросы без результата</p>
                      <p className="text-3xl font-bold text-orange-600 mb-2">8.2%</p>
                      <p className="text-xs text-slate-600">Требуется расширение индекса</p>
                    </div>
                  </div>
                </Card>

                {/* Satisfaction */}
                <Card className="border-l-4 border-blue-500 bg-blue-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <BarChartOutlined sx={{ fontSize: 20 }} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Удовлетворенность</p>
                      <p className="text-3xl font-bold text-blue-600 mb-2">92%</p>
                      <p className="text-xs text-slate-600">Пользователи находят нужное</p>
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-6">
                {/* Critical Errors */}
                <Card className="border-l-4 border-red-500 bg-red-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Критические ошибки</p>
                      <p className="text-3xl font-bold text-red-600 mb-2">12</p>
                      <p className="text-xs text-slate-600">Основная проблема: низкое качество сканов (DPI &lt; 150)</p>
                    </div>
                  </div>
                </Card>

                {/* Warnings */}
                <Card className="border-l-4 border-orange-500 bg-orange-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Предупреждения</p>
                      <p className="text-3xl font-bold text-orange-600 mb-2">34</p>
                      <p className="text-xs text-slate-600">Отсутствующие реквизиты, низкая confidence (&lt; 85%)</p>
                    </div>
                  </div>
                </Card>

                {/* Success Rate */}
                <Card className="border-l-4 border-green-500 bg-green-50">
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Успешная обработка</p>
                      <p className="text-3xl font-bold text-green-600 mb-2">96%</p>
                      <p className="text-xs text-slate-600">1,201 из 1,247 документов обработано успешно без ошибок</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Rules and Policies Tab - Agent 4 only */}
      {activeTab === 'rules' && agent?.id === 4 && (
        <div className="space-y-6">
          {/* Правила для документов */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Правила для документов</h3>
            <div className="space-y-4">
              {/* Rule 1 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Обязательные реквизиты</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Все входящие документы должны содержать: номер, дату, наименование контрагента, сумму (для финансовых документов)
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Блокирующее</span></span>
                      <span className="text-slate-600">Приоритет: <span className="font-semibold text-slate-900">Высокий</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Блокировать</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 2 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Проверка дубликатов</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Автоматическое определение повторяющихся документов по номеру и дате
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Документация</span></span>
                      <span className="text-slate-600">Приоритет: <span className="font-semibold text-slate-900">Средний</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Предупреждение</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 3 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Контроль суммы документа</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Документы на сумму свыше 1 000 000 сом требуют дополнительного согласования с генеральным директором
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Лимит</span></span>
                      <span className="text-slate-600">Порог: <span className="font-semibold text-slate-900">1,000,000 KGS</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Эскалация</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>
            </div>
          </div>

          {/* Правила для электронной подписи */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Правила для электронной подписи</h3>
            <div className="space-y-4">
              {/* Rule 4 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Валидация сертификата ЭЦП</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Проверка действительности сертификата на Кыргызской Республики
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Криптография</span></span>
                      <span className="text-slate-600">Приоритет: <span className="font-semibold text-slate-900">Критический</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Блокировать</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 5 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Контроль срока действия ЭЦП</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Уведомление за 30 дней до истечения срока действия сертификата подписи
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Мониторинг</span></span>
                      <span className="text-slate-600">Период: <span className="font-semibold text-slate-900">30 дней</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Уведомить</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>
            </div>
          </div>

          {/* Правила согласования */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Правила согласования</h3>
            <div className="space-y-4">
              {/* Rule 6 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Контроль сроков SLA</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Договоры должны быть согласованы в течение 3 рабочих дней, срочно - 1 день
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">SLA</span></span>
                      <span className="text-slate-600">Критично: <span className="font-semibold text-slate-900">3 дня</span></span>
                      <span className="text-slate-600">Срочно: <span className="font-semibold text-slate-900">1 день</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 7 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Обязательное согласование</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Финансовые документы требуют согласования финансового директора, юридические - юриста
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Маршрутизация</span></span>
                      <span className="text-slate-600">Приоритет: <span className="font-semibold text-slate-900">Высокий</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Блокировать</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>
            </div>
          </div>

          {/* Правила для договоров */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Правила для договоров</h3>
            <div className="space-y-4">
              {/* Rule 8 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Мониторинг истечения сроков</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Уведомление о договорах, срок действия которых истекает в течение 30 дней
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Мониторинг</span></span>
                      <span className="text-slate-600">Период: <span className="font-semibold text-slate-900">30 дней</span></span>
                      <span className="text-slate-600">Частота: <span className="font-semibold text-slate-900">Ежедневно</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 9 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Контроль существенных условий</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Проверка наличия всех существенных условий: предмет договора, цена, сроки, реквизиты сторон
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Валидация</span></span>
                      <span className="text-slate-600">Приоритет: <span className="font-semibold text-slate-900">Критический</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Блокировать</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>
            </div>
          </div>

          {/* Правила аудита */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Правила аудита</h3>
            <div className="space-y-4">
              {/* Rule 10 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Полный audit trail</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      Запись всех действий с документами: создание, изменение, согласование, отклонение, удаление
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">Логирование</span></span>
                      <span className="text-slate-600">Хранение: <span className="font-semibold text-slate-900">5 лет</span></span>
                      <span className="text-slate-600">Детализация: <span className="font-semibold text-slate-900">Полная</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>

              {/* Rule 11 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Выявление аномалий</h4>
                    <p className="text-xs text-slate-600 mb-3">
                      ML-модель для определения нетипичных действий: массовое согласование, подозрительные суммы, необычное время
                    </p>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-slate-600">Тип: <span className="font-semibold text-slate-900">AI-анализ</span></span>
                      <span className="text-slate-600">Модель: <span className="font-semibold text-slate-900">Anomaly Detection</span></span>
                      <span className="text-slate-600">Действие: <span className="font-semibold text-slate-900">Алерт</span></span>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle-switch flex-shrink-0 ml-4" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Audit Tab - Agent 4 only */}
      {activeTab === 'audit' && agent?.id === 4 && (
        <div className="space-y-6">
          {/* Audit Trail Table */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">История операций (Audit Trail)</h3>

            {/* Filters */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <select
                  value={auditActionFilter}
                  onChange={(e) => setAuditActionFilter(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все действия</option>
                  <option value="Согласовано">Согласовано</option>
                  <option value="Создано">Создано</option>
                  <option value="Изменено">Изменено</option>
                  <option value="Отклонено">Отклонено</option>
                  <option value="Эскалация">Эскалация</option>
                  <option value="Проверка">Проверка</option>
                  <option value="Удалено">Удалено</option>
                  <option value="Обработано">Обработано</option>
                  <option value="Синхронизация">Синхронизация</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={auditUserFilter}
                  onChange={(e) => setAuditUserFilter(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все пользователи</option>
                  <option value="Иванов И.И.">Иванов И.И.</option>
                  <option value="Петрова А.С.">Петрова А.С.</option>
                  <option value="Сидоров П.К.">Сидоров П.К.</option>
                  <option value="Козлова Е.В.">Козлова Е.В.</option>
                  <option value="AI Document Agent">AI Document Agent</option>
                  <option value="AI Workflow Agent">AI Workflow Agent</option>
                  <option value="AI Compliance Agent">AI Compliance Agent</option>
                  <option value="AI Integration Agent">AI Integration Agent</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={auditDocTypeFilter}
                  onChange={(e) => setAuditDocTypeFilter(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все типы документов</option>
                  <option value="Договор">Договоры</option>
                  <option value="Счет">Счета</option>
                  <option value="Акт">Акты</option>
                  <option value="Накладная">Накладные</option>
                  <option value="Спецификация">Спецификации</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <input
                  type="date"
                  value={auditDate}
                  onChange={(e) => setAuditDate(e.target.value)}
                  className="px-4 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">Время</th>
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">Пользователь</th>
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">Действие</th>
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">Документ</th>
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">Детали</th>
                    <th className="text-left text-xs font-semibold text-slate-600 uppercase pb-3">IP адрес</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAuditData.map((item, index) => (
                    <tr key={item.id} className={index !== filteredAuditData.length - 1 ? "border-b border-slate-100" : ""}>
                      <td className="py-3 text-sm text-slate-600">{item.time}</td>
                      <td className="py-3 text-sm font-medium text-slate-900">{item.user}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            item.actionType === 'success' ? 'success' :
                            item.actionType === 'error' ? 'error' :
                            item.actionType === 'warning' ? 'warning' : 'info'
                          }
                          size="sm"
                        >
                          {item.action}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm text-slate-900">{item.document}</td>
                      <td className="py-3 text-xs text-slate-600">{item.details}</td>
                      <td className="py-3 text-xs text-slate-500 font-mono">{item.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6 pt-4 border-slate-200">
              <p className="text-sm text-slate-600">
                Показано 1-{Math.min(filteredAuditData.length, 15)} из {filteredAuditData.length} записей
                {(auditActionFilter !== 'all' || auditUserFilter !== 'all' || auditDocTypeFilter !== 'all') && (
                  <span className="ml-2 text-blue-600">(отфильтровано из {auditData.length})</span>
                )}
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">←</Button>
                <Button variant="primary" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <span className="text-sm text-slate-600">...</span>
                <Button variant="outline" size="sm">831</Button>
                <Button variant="outline" size="sm">→</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reports Tab - Agent 4 only */}
      {activeTab === 'reports' && agent?.id === 4 && (
        <div className="space-y-6">
          {/* Standard Reports */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Стандартные отчеты</h3>
            <div className="space-y-3">
              {/* Report 1 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AssignmentOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Сводный отчет по compliance</h4>
                    <p className="text-xs text-slate-600">Общая статистика соответствия за период</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Сводный отчет по compliance', 'Общая статистика соответствия за период')}>Сформировать</Button>
              </div>

              {/* Report 2 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AccessTimeOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Истекающие договоры</h4>
                    <p className="text-xs text-slate-600">Договоры с истекающим сроком в ближайшие 30/60/90 дней</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Истекающие договоры', 'Договоры с истекающим сроком в ближайшие 30/60/90 дней')}>Сформировать</Button>
              </div>

              {/* Report 3 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <PlaylistAddCheckOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Результаты проверок</h4>
                    <p className="text-xs text-slate-600">Детальный отчет по всем автоматическим проверкам</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Результаты проверок', 'Детальный отчет по всем автоматическим проверкам')}>Сформировать</Button>
              </div>

              {/* Report 4 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <WarningAmberOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Нарушения и риски</h4>
                    <p className="text-xs text-slate-600">Выявленные нарушения политик и потенциальные риски</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Нарушения и риски', 'Выявленные нарушения политик и потенциальные риски')}>Сформировать</Button>
              </div>

              {/* Report 5 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AssignmentOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Audit trail</h4>
                    <p className="text-xs text-slate-600">История всех операций за выбранный период</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Audit trail', 'История всех операций за выбранный период')}>Сформировать</Button>
              </div>

              {/* Report 6 */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GpsFixedOutlined sx={{ fontSize: 24 }} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Статус SLA</h4>
                    <p className="text-xs text-slate-600">Отчет по электронным подписям и сертификатам</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleGenerateReport('Статус SLA', 'Отчет по электронным подписям и сертификатам')}>Сформировать</Button>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Compliance Trend */}
            <div className="col-span-2">
              <Card className="h-full">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Ежемесячная динамика соблюдения требований</h3>
                <p className="text-xs text-slate-600 mb-4">График: Оценка соответствия требований по дням</p>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={[
                    { day: '30 дне', score: 98.5 },
                    { day: '27 дне', score: 96.2 },
                    { day: '24 дне', score: 97.8 },
                    { day: '21 дне', score: 95.5 },
                    { day: '18 дне', score: 98.1 },
                    { day: '15 дне', score: 99.0 },
                    { day: '12 дне', score: 97.3 },
                    { day: '9 дне', score: 98.8 },
                    { day: '6 дне', score: 96.7 },
                    { day: '3 дне', score: 99.5 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="day" stroke="#64748B" style={{ fontSize: '12px' }} />
                    <YAxis domain={[90, 100]} stroke="#64748B" style={{ fontSize: '12px' }} tickFormatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Line type="monotone" dataKey="score" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Right Column - Key Metrics */}
            <div>
              <Card className="h-full flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Ключевые метрики</h3>
                <div className="flex-1 flex flex-col justify-around">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Compliance Score</p>
                    <p className="text-3xl font-bold text-green-600">100%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Успешных проверок</p>
                    <p className="text-3xl font-bold text-slate-900">2,847</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Нарушений</p>
                    <p className="text-3xl font-bold text-green-600">0</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Среднее время проверки</p>
                    <p className="text-3xl font-bold text-slate-900">1.2с</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Document Type Checks */}
            <div className="col-span-2">
              <Card className="h-full">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Проверки по типам документов</h3>
                <p className="text-xs text-slate-600 mb-4">Диаграмма: Распределение проверок</p>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Договоры', value: 23, color: '#3B82F6' },
                        { name: 'Приказы', value: 19, color: '#475569' },
                        { name: 'Счета', value: 16, color: '#06B6D4' },
                        { name: 'Акты', value: 14, color: '#22C55E' },
                        { name: 'Накладные', value: 12, color: '#8B5CF6' },
                        { name: 'Служебные записки', value: 8, color: '#EF4444' },
                        { name: 'Другие', value: 8, color: '#F59E0B' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {[
                        { name: 'Договоры', value: 23, color: '#3B82F6' },
                        { name: 'Приказы', value: 19, color: '#475569' },
                        { name: 'Счета', value: 16, color: '#06B6D4' },
                        { name: 'Акты', value: 14, color: '#22C55E' },
                        { name: 'Накладные', value: 12, color: '#8B5CF6' },
                        { name: 'Служебные записки', value: 8, color: '#EF4444' },
                        { name: 'Другие', value: 8, color: '#F59E0B' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-blue-600"></div>
                    <span className="text-xs text-slate-600">Договоры (23%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-slate-600"></div>
                    <span className="text-xs text-slate-600">Приказы (19%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-cyan-600"></div>
                    <span className="text-xs text-slate-600">Счета (16%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-green-600"></div>
                    <span className="text-xs text-slate-600">Акты (14%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-purple-600"></div>
                    <span className="text-xs text-slate-600">Накладные (12%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-red-600"></div>
                    <span className="text-xs text-slate-600">Служебные записки (8%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-sm bg-orange-600"></div>
                    <span className="text-xs text-slate-600">Другие (8%)</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Expiring Contracts */}
            <div>
              <Card className="h-full flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Истекающие договоры</h3>
                <p className="text-xs text-slate-600 mb-4">График: Договоры истекающие по месяцам</p>
                <div className="flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                    { month: 'Янв', expiring: 15, extended: 12, processing: 8 },
                    { month: 'Фев', expiring: 12, extended: 18, processing: 6 },
                    { month: 'Мар', expiring: 18, extended: 15, processing: 10 },
                    { month: 'Апр', expiring: 14, extended: 20, processing: 7 },
                    { month: 'Май', expiring: 20, extended: 16, processing: 12 },
                    { month: 'Июн', expiring: 16, extended: 22, processing: 9 },
                    { month: 'Июл', expiring: 25, extended: 18, processing: 14 },
                    { month: 'Авг', expiring: 18, extended: 20, processing: 11 },
                    { month: 'Сен', expiring: 22, extended: 24, processing: 13 },
                    { month: 'Окт', expiring: 28, extended: 20, processing: 15 },
                    { month: 'Ноя', expiring: 20, extended: 26, processing: 10 },
                    { month: 'Дек', expiring: 16, extended: 22, processing: 12 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" stroke="#64748B" style={{ fontSize: '10px' }} />
                    <YAxis stroke="#64748B" style={{ fontSize: '10px' }} />
                    <Tooltip />
                    <Legend
                      wrapperStyle={{ fontSize: '10px' }}
                      iconType="square"
                    />
                    <Bar dataKey="expiring" name="Истекают" fill="#EF4444" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="extended" name="Продлены" fill="#22C55E" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="processing" name="В обработке" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Agent 5 - Forecasts Tab */}
      {activeTab === 'forecasts' && agent?.id === 5 && (
        <div className="space-y-6">
          {/* Main Chart */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Точность прогнозов за месяц</h3>
            <p className="text-xs text-slate-500 mb-4">📊 График: Точность предсказаний по типам за 30 дней</p>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={[
                { date: '20 декабря', sroки: 88, нагрузка: 85, риски: 82, эффективность: 90 },
                { date: '21 декабря', sroки: 89, нагрузка: 87, риски: 80, эффективность: 89 },
                { date: '24 декабря', sroки: 87, нагрузка: 86, риски: 83, эффективность: 91 },
                { date: '26 декабря', sroки: 90, нагрузка: 88, риски: 81, эффективность: 90 },
                { date: '30 декабря', sroки: 88, нагрузка: 84, риски: 85, эффективность: 92 },
                { date: '31 декабря', sroки: 91, нагрузка: 89, риски: 84, эффективность: 91 },
                { date: '5 января', sroки: 89, нагрузка: 87, риски: 86, эффективность: 93 },
                { date: '8 января', sroки: 92, нагрузка: 90, риски: 85, эффективность: 91 },
                { date: '21 января', sroки: 90, нагрузка: 88, риски: 87, эффективность: 94 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#64748B" style={{ fontSize: '10px' }} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#64748B" style={{ fontSize: '10px' }} domain={[70, 100]} />
                <Tooltip />
                <Legend
                  wrapperStyle={{ fontSize: '12px' }}
                  iconType="circle"
                />
                <Line type="monotone" dataKey="sroки" name="Сроки согласования" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="нагрузка" name="Нагрузка" stroke="#F59E0B" strokeWidth={2} />
                <Line type="monotone" dataKey="риски" name="Риски" stroke="#EF4444" strokeWidth={2} />
                <Line type="monotone" dataKey="эффективность" name="Эффективность" stroke="#22C55E" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Прогнозы сроков согласования */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Прогнозы сроков согласования</h3>
            <div className="space-y-4">
              {/* Прогноз 1 */}
              <Card className="border-l-4 border-green-500">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-base font-bold text-slate-900">Договор поставки №2024-456</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">88% точность</span>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Получатель: ОсОО "Газпромнефть" • 3 этапа согласования. ML-анализ 2,847 аналогичных документов показывает высокую вероятность своевременного согласования.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Прогнозируемое время</p>
                      <p className="text-2xl font-bold text-blue-600">2.1д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Загрузка согласующих</p>
                      <p className="text-2xl font-bold text-green-600">Норма</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Риск задержки</p>
                      <p className="text-2xl font-bold text-green-600">12%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Аналогичных документов</p>
                      <p className="text-2xl font-bold text-blue-600">2,847</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Типовой документ согласования, не требует дополнительных действий. Прогноз основан на текущем дне недели и опытности процедур в системе.
                </div>
              </Card>

              {/* Прогноз 2 */}
              <Card className="border-l-4 border-orange-500">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-base font-bold text-slate-900">Счет на оплату №789</h4>
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded">76% точность</span>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  ТНК • 500,000 сом • 5 этапов согласования. Выявлен повышенный риск задержки из-за высокой загрузки финансового директора.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Прогнозируемое время</p>
                      <p className="text-2xl font-bold text-blue-600">1.8д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Загрузка согласующих</p>
                      <p className="text-2xl font-bold text-orange-600">+40%</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Риск задержки</p>
                      <p className="text-2xl font-bold text-orange-600">28%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Период</p>
                      <p className="text-2xl font-bold text-slate-600">Конец кв.</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Рассмотреть делегирование заместителю или отложить неприоритетные операции. Финансовый директор имеет 2% документов выше нормы.
                </div>
              </Card>
            </div>
          </div>

          {/* Прогнозы нагрузки */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Прогнозы нагрузки</h3>
            <div className="space-y-4">
              {/* Прогноз 1 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-base font-bold text-slate-900">Пиковая нагрузка на систему</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">92% точность</span>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Конец квартала Q4 2025. На основе анализа исторических данных за 8 кварталов прогнозируется значительный рост нагрузки на систему документооборота.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Ожидаемый пик</p>
                      <p className="text-2xl font-bold text-blue-600">18-20 дек</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Сезонность</p>
                      <p className="text-2xl font-bold text-purple-600">Высокая</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Рост нагрузки</p>
                      <p className="text-2xl font-bold text-orange-600">+40%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Кварталов в анализе</p>
                      <p className="text-2xl font-bold text-blue-600">8</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Превентивное масштабирование инфраструктуры, увеличение согласующих лиц. Требования по сдаче периода создают дополнительную нагрузку.
                </div>
              </Card>

              {/* Прогноз 2 */}
              <Card className="border-l-4 border-blue-500">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-base font-bold text-slate-900">Загрузка юридического отдела</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">81% точность</span>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Прогноз на ближайшие 2 дня для ТОП-5 исполнителей. Текущая скорость поступления договоров превышает норму на 60%.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Ожидано документов</p>
                      <p className="text-2xl font-bold text-blue-600">67 шт</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Превышение нормы</p>
                      <p className="text-2xl font-bold text-orange-600">+60%</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Среднее время</p>
                      <p className="text-2xl font-bold text-blue-600">2.8д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Горизонт прогноза</p>
                      <p className="text-2xl font-bold text-slate-600">2 дня</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Приоритизировать ресурсы, рассмотреть возможность расширения отдела. Планируемые встречи с контрагентами увеличат поток документов.
                </div>
              </Card>
            </div>
          </div>

          {/* Прогнозы эффективности */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Прогнозы эффективности</h3>
            <Card className="border-l-4 border-green-500">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-base font-bold text-slate-900">Коэффициент автоматизации</h4>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">88% точность</span>
              </div>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Прогноз на следующий квартал. Благодаря самообучению ML-моделей и оптимизации маршрутов AI ожидается рост автоматизации.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Текущий показатель</p>
                    <p className="text-2xl font-bold text-blue-600">87%</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Рост точности ML</p>
                    <p className="text-2xl font-bold text-green-600">+2%/мес</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Прогноз через месяц</p>
                    <p className="text-2xl font-bold text-green-600">91%</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Экономия времени</p>
                    <p className="text-2xl font-bold text-green-600">30+ ч/мес</p>
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold">Ожидаемый эффект:</span> Увеличение базы правил RAS систем, оптимизация маршрутов AI приведут к экономии 30+ человеко-часов в месяц.
              </div>
            </Card>
          </div>

          {/* Прогнозы рисков */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Прогнозы рисков</h3>
            <Card className="border-l-4 border-red-500">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-base font-bold text-slate-900">Риск превышения SLA</h4>
                <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded">76% точность</span>
              </div>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Критичные документы на следующей неделе. Высокая загрузка ключевых согласующих и предстоящие праздники создают риски.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Документов на проверку</p>
                    <p className="text-2xl font-bold text-orange-600">8 шт</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Период риска</p>
                    <p className="text-2xl font-bold text-red-600">14-18 янв</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Вероятность задержки</p>
                    <p className="text-2xl font-bold text-orange-600">22%</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Загрузка согласующих</p>
                    <p className="text-2xl font-bold text-red-600">Высокая</p>
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold">Рекомендация:</span> Проактивное эскалирование руководству, увеличение ресурсов команд согласующих, проверка и перераспределение нагрузки.
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Agent 5 - Insights Tab */}
      {activeTab === 'insights' && agent?.id === 5 && (
        <div className="space-y-6">
          {/* Ключевые инсайты */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Ключевые инсайты</h3>
            <div className="space-y-4">
              {/* Инсайт 1 */}
              <Card className="border-l-4 border-blue-500">
                <h4 className="text-base font-bold text-slate-900 mb-2">Параллельное согласование сократит время на 1.2 дня</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  ML-анализ 2,847 договоров показал, что юридический отдел может согласовывать документы параллельно с финансовым отделом без потери качества проверки. В 94% случаев замечания отделов не пересекаются, что делает параллельную обработку безопасной.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Текущее время</p>
                      <p className="text-2xl font-bold text-blue-600">2.3д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Экономия</p>
                      <p className="text-2xl font-bold text-green-600">-52%</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">После внедрения</p>
                      <p className="text-2xl font-bold text-green-600">1.1д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Охват</p>
                      <p className="text-2xl font-bold text-blue-600">67 док/мес</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Внедрить параллельное согласование для договоров категории А и Б. Ожидаемая экономия: 80 человеко-часов в месяц. Требуется согласование с начальниками отделов.
                </div>
              </Card>

              {/* Инсайт 2 */}
              <Card className="border-l-4 border-blue-500">
                <h4 className="text-base font-bold text-slate-900 mb-2">Коэффициент автоматизации растет на 5% ежемесячно</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  За последние 6 месяцев точность ML-моделей улучшилась с 82% до 87% благодаря самообучению на данных компании. Прогноз: к концу квартала достигнет 91%, что позволит автоматизировать дополнительные 120 документов в месяц.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">6 месяцев назад</p>
                      <p className="text-2xl font-bold text-blue-600">82%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Прогноз через месяц</p>
                      <p className="text-2xl font-bold text-green-600">91%</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Сегодня</p>
                      <p className="text-2xl font-bold text-blue-600">87%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Рост</p>
                      <p className="text-2xl font-bold text-green-600">+5%/мес</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Продолжить обучение моделей. Рассмотреть расширение автоматизации на новые типы документов (спецификации, акты сверки). Потенциал: дополнительная экономия 40 человеко-часов в месяц.
                </div>
              </Card>

              {/* Инсайт 3 */}
              <Card className="border-l-4 border-blue-500">
                <h4 className="text-base font-bold text-slate-900 mb-2">Сезонность: пик нагрузки 18-25 числа каждого месяца</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Анализ 12 месяцев показал стабильную закономерность: 60% документов поступает в период с 18 по 25 число. Это связано с бухгалтерскими закрытиями и требованиями по сдаче финансовой отчетности.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Обычная нагрузка</p>
                      <p className="text-2xl font-bold text-blue-600">18 док/д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Увеличение</p>
                      <p className="text-2xl font-bold text-orange-600">+133%</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Пиковая нагрузка</p>
                      <p className="text-2xl font-bold text-orange-600">42 док/д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Период</p>
                      <p className="text-sm font-bold text-blue-600">18-25 число</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Превентивно планировать ресурсы: уведомлять сотрудников за 3 дня, привлекать дополнительных специалистов, активировать автоматическую регистрацию документов 20-23 числа.
                </div>
              </Card>

              {/* Инсайт 4 */}
              <Card className="border-l-4 border-blue-500">
                <h4 className="text-base font-bold text-slate-900 mb-2">Риск накопления договоров в конце квартала</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Исторические данные за 8 кварталов показывают накопление договоров (+42%) в последние дни квартала. В Q3 2024 это привело к задержкам и нарушениям SLA. Текущий объем в юридическом отделе: 67 договоров.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Текущий объем</p>
                      <p className="text-2xl font-bold text-blue-600">67 док</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Период риска</p>
                      <p className="text-sm font-bold text-orange-600">20-31 дек</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Прогноз роста</p>
                      <p className="text-2xl font-bold text-orange-600">94 док</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Уровень риска</p>
                      <p className="text-lg font-bold text-red-600">Высокий</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Начать превентивную обработку с 15 декабря; повысить приоритет договорных документов, привлечь дополнительных специалистов. Перераспределить нагрузку между отделами.
                </div>
              </Card>

              {/* Инсайт 5 */}
              <Card className="border-l-4 border-blue-500">
                <h4 className="text-base font-bold text-slate-900 mb-2">RAG-система может сократить время поиска на 85%</h4>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Сотрудники тратят в среднем 45 минут в день на поиск информации в документах. RAG-система (векторизованный поиск) сократила это время на 85% в пилотной группе. Потенциальная экономия для всей компании: 150+ сотрудников.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Текущее время</p>
                      <p className="text-2xl font-bold text-blue-600">45 мин/д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Экономия времени</p>
                      <p className="text-2xl font-bold text-green-600">38 мин/д</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">После внедрения</p>
                      <p className="text-2xl font-bold text-green-600">7 мин/д</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Охват</p>
                      <p className="text-2xl font-bold text-blue-600">150 сотр</p>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold">Рекомендация:</span> Провести обучение сотрудников работе с RAG-чат-ботом. Создать базу часто задаваемых вопросов. Интегрировать систему с основными источниками данных компании.
                </div>
              </Card>
            </div>
          </div>

          {/* Обнаруженные паттерны и Влияние инсайтов */}
          <div className="grid grid-cols-3 gap-6" style={{ gridTemplateColumns: '2fr 1fr' }}>
            {/* Left - Обнаруженные паттерны */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Обнаруженные паттерны</h3>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-base font-semibold text-slate-900">Быстрые согласования в утренние часы</h4>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">92% повтор</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2 leading-relaxed">
                    Документы, отправленные на согласование с 9:00 до 11:00, согласовываются на 35% быстрее.
                  </p>
                  <p className="text-xs text-slate-500">Потенциал: приоритизировать отправку в утренние часы</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-base font-semibold text-slate-900">Снижение активности в пятницу</h4>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">88% повтор</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2 leading-relaxed">
                    Скорость согласования в пятницу на 28% ниже, чем в среду.
                  </p>
                  <p className="text-xs text-slate-500">Потенциал: критичные документы отправлять не позднее четверга</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-base font-semibold text-slate-900">Корреляция сумма-время</h4>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">85% повтор</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2 leading-relaxed">
                    Документы до 500,000 сом согласовываются в 2 раза быстрее крупных.
                  </p>
                  <p className="text-xs text-slate-500">Потенциал: разные SLA для разных сумм</p>
                </div>
              </div>
            </Card>

            {/* Right - Влияние инсайтов */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Влияние инсайтов</h3>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-base font-semibold text-slate-900">Внедрено в Q4 2024</h4>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">45 шт</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                    Автоматическая эскалация, оптимизация маршрутов, RAG-обучение
                  </p>
                  <p className="text-xs text-green-600">✓ Экономия 340 человеко-часов</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-base font-semibold text-slate-900">Измеримый эффект</h4>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded whitespace-nowrap">87% точность</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                    Время согласования сократилось с 2.1 до 1.8 дня (-14%)
                  </p>
                  <p className="text-xs text-green-600">✓ Подтверждено данными</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Agent 5 - Models Tab */}
      {activeTab === 'models' && agent?.id === 5 && (
        <div className="space-y-6">
          {/* Производственные модели */}
          <Card>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Производственные модели</h2>

            <div className="space-y-4">
              {/* Model 1: Time Prediction Model */}
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Time Prediction Model v3.2</h3>
                    <p className="text-xs text-slate-500 mt-1">RandomForestRegressor • sklearn 1.3.0</p>
                  </div>
                  <Badge variant="success">✓ Активна</Badge>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Прогнозирование времени согласования документов на основе исторических данных, типа документа, загрузки согласующих, времени суток, дня недели и других факторов.
                </p>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">ТОЧНОСТЬ (MAPE)</p>
                    <p className="text-2xl font-bold text-blue-600">89 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">R² SCORE</p>
                    <p className="text-2xl font-bold text-blue-600">0.87</p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">MAE</p>
                    <p className="text-2xl font-bold text-blue-600">0.3 <span className="text-sm font-normal">дня</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">ПРЕДСКАЗАНИЙ</p>
                    <p className="text-2xl font-bold text-blue-600">1.2K <span className="text-sm font-normal">/день</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 text-xs text-slate-600">
                  <div>
                    <span className="font-medium">Обучающая выборка:</span> <span className="font-semibold">2,847 документов</span> | Признаков (features): <span className="font-semibold">24</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">Последнее обучение:</span> <span className="font-semibold">2024-12-12 14:23</span> | Версия: <span className="font-semibold">v3.2 (production)</span>
                  </div>
                </div>
              </div>

              {/* Model 2: Bottleneck Detection Model */}
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Bottleneck Detection Model v2.1</h3>
                    <p className="text-xs text-slate-500 mt-1">GradientBoostingClassifier • sklearn 1.3.0</p>
                  </div>
                  <Badge variant="success">✓ Активна</Badge>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Выявление узких мест в процессах согласования: перегруженные согласующие, проблемные этапы маршрутов, риски задержек. Классифицирует по степени критичности.
                </p>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">PRECISION</p>
                    <p className="text-2xl font-bold text-blue-600">92 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">RECALL</p>
                    <p className="text-2xl font-bold text-blue-600">88 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">F1-SCORE</p>
                    <p className="text-2xl font-bold text-blue-600">0.90</p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">АНАЛИЗОВ</p>
                    <p className="text-2xl font-bold text-blue-600">450 <span className="text-sm font-normal">/день</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 text-xs text-slate-600">
                  <div>
                    <span className="font-medium">Обучающая выборка:</span> <span className="font-semibold">1,456 сценариев</span> | Классов: <span className="font-semibold">3 (низкий, средний, высокий)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">Последнее обучение:</span> <span className="font-semibold">2024-12-10 09:15</span> | Версия: <span className="font-semibold">v2.1 (production)</span>
                  </div>
                </div>
              </div>

              {/* Model 3: Load Forecasting Model */}
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Load Forecasting Model v1.8</h3>
                    <p className="text-xs text-slate-500 mt-1">Prophet • Facebook Time Series</p>
                  </div>
                  <Badge variant="success">✓ Активна</Badge>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Прогнозирование нагрузки на систему и отдельных согласующих на основе временных рядов с учетом сезонности, праздников, отчетных периодов.
                </p>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">RMSE</p>
                    <p className="text-2xl font-bold text-blue-600">4.2 <span className="text-sm font-normal">док</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">MAPE</p>
                    <p className="text-2xl font-bold text-blue-600">12 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">ГОРИЗОНТ</p>
                    <p className="text-2xl font-bold text-blue-600">30 <span className="text-sm font-normal">дней</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">ПРОГНОЗОВ</p>
                    <p className="text-2xl font-bold text-blue-600">120 <span className="text-sm font-normal">/день</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 text-xs text-slate-600">
                  <div>
                    <span className="font-medium">Обучающая выборка:</span> <span className="font-semibold">365 дней (12 месяцев)</span> | Сезонностей: <span className="font-semibold">3 (недельная, месячная, квартальная)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">Последнее обучение:</span> <span className="font-semibold">2024-12-08 22:00</span> | Версия: <span className="font-semibold">v1.8 (production)</span>
                  </div>
                </div>
              </div>

              {/* Model 4: Anomaly Detection Model */}
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Anomaly Detection Model v1.5</h3>
                    <p className="text-xs text-slate-500 mt-1">Isolation Forest • sklearn 1.3.0</p>
                  </div>
                  <Badge variant="warning">⚠ Переобучение</Badge>
                </div>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Обнаружение аномалий в поведении пользователей и процессах: аномальные согласования, подозрительные операции, нехарактерные индикаторы риска, нетипичные паттерны.
                </p>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">PRECISION</p>
                    <p className="text-2xl font-bold text-blue-600">85 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">RECALL</p>
                    <p className="text-2xl font-bold text-blue-600">78 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">FALSE POSITIVE</p>
                    <p className="text-2xl font-bold text-blue-600">3 <span className="text-sm font-normal">%</span></p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <p className="text-xs text-slate-500 mb-1">ПРОВЕРОК</p>
                    <p className="text-2xl font-bold text-blue-600">2.3K <span className="text-sm font-normal">/день</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 text-xs text-slate-600">
                  <div>
                    <span className="font-medium">Обучающая выборка:</span> <span className="font-semibold">12,456 операций</span> | Аномалий в обучении: <span className="font-semibold">5% (contamination)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">Последнее обучение:</span> <span className="font-semibold">2024-12-14 18:58</span> | Версия: <span className="font-semibold">v1.5 (testing)</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Лог последнего обучения */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-3">Лог последнего обучения</h3>
            <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
              <div className="text-slate-500">[2024-12-14 10:35:11] <span className="text-blue-400">[INFO]</span> Starting model training: Anomaly Detection v1.4 <span className="text-cyan-400">[2024-12-14 10:35:14]</span> <span className="text-yellow-400">[INFO]</span> Loading dataset: 12,456 samples, 18 features <span className="text-cyan-400">[2024-12-14 10:35:15]</span> <span className="text-green-400">[SUCCESS]</span> Data preprocessing complete. <span className="text-cyan-400">[2024-12-14 10:35:16]</span> <span className="text-yellow-400">[INFO]</span> Training Isolation Forest model (contamination=0.05) <span className="text-cyan-400">[2024-12-14 10:37:18]</span> <span className="text-green-400">[SUCCESS]</span> Model training completed. <span className="text-cyan-400">[2024-12-14 10:37:19]</span> <span className="text-blue-400">[INFO]</span> Evaluating model on test set (2,491 samples). <span className="text-cyan-400">[2024-12-14 10:37:21]</span> <span className="text-green-400">[SUCCESS]</span> Precision: 85.8%, Recall: 78.4%, F1: 81.9% <span className="text-cyan-400">[2024-12-14 10:37:21]</span> <span className="text-green-400">[SUCCESS]</span> Model validation before prediction. <span className="text-cyan-400">[2024-12-14 10:37:22]</span> <span className="text-green-400">[SUCCESS]</span> Training completed. Awaiting deployment approval.</div>
            </div>
          </div>

          {/* Динамика точности моделей */}
          <Card>
            <h3 className="text-base font-bold text-slate-900 mb-4">Динамика точности моделей</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[
                { date: 'Сен', timePrediction: 87, bottleneck: 90, loadForecast: 86, anomaly: 82 },
                { date: 'Окт', timePrediction: 88, bottleneck: 91, loadForecast: 87, anomaly: 83 },
                { date: 'Ноя', timePrediction: 88.5, bottleneck: 91.5, loadForecast: 88, anomaly: 84 },
                { date: 'Дек', timePrediction: 89, bottleneck: 92, loadForecast: 88.5, anomaly: 85 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#64748B" style={{ fontSize: '12px' }} />
                <YAxis stroke="#64748B" style={{ fontSize: '12px' }} domain={[80, 95]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="timePrediction" stroke="#3B82F6" strokeWidth={2} name="Прогноз времени" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="bottleneck" stroke="#22C55E" strokeWidth={2} name="Узкие места" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="loadForecast" stroke="#F59E0B" strokeWidth={2} name="Прогноз нагрузки" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="anomaly" stroke="#EF4444" strokeWidth={2} name="Аномалии" dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {/* Agent 5 - Reports Tab */}
      {activeTab === 'reports5' && agent?.id === 5 && (
        <div className="space-y-6">
          {/* Analytics Reports */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Аналитические отчеты</h3>
            <div className="space-y-3">
              {[
                { title: 'Отчет по точности прогнозов', desc: 'Сравнение прогнозов с фактическими данными', icon: '📊' },
                { title: 'Динамика документооборота', desc: 'Тренды и сезонность за период', icon: '📈' },
                { title: 'Эффективность моделей ML', desc: 'Метрики качества всех моделей', icon: '🤖' },
                { title: 'Выявленные аномалии', desc: 'Список обнаруженных отклонений и паттернов', icon: '⚠️' },
                { title: 'Прогноз нагрузки', desc: 'Предстоящие пики активности', icon: '📅' },
                { title: 'Рекомендации по оптимизации', desc: 'AI-генерируемые советы для улучшения', icon: '💡' },
              ].map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                      {report.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 mb-1">{report.title}</h4>
                      <p className="text-xs text-slate-600">{report.desc}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Сформировать</Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Charts Section */}
          <div className="grid grid-cols-3 gap-6" style={{ gridTemplateColumns: '2fr 1fr' }}>
            {/* Trend Chart */}
            <div className="grid grid-rows-2 gap-6">
              <Card className="h-full flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Тренд точности прогнозов</h3>
                <p className="text-xs text-slate-600 mb-4">Динамика за последние 6 месяцев</p>
                <div className="flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Июл', accuracy: 85 },
                      { month: 'Авг', accuracy: 86 },
                      { month: 'Сен', accuracy: 87 },
                      { month: 'Окт', accuracy: 88 },
                      { month: 'Ноя', accuracy: 88.5 },
                      { month: 'Дек', accuracy: 89.3 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="month" stroke="#64748B" style={{ fontSize: '10px' }} />
                      <YAxis stroke="#64748B" style={{ fontSize: '10px' }} domain={[80, 95]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="accuracy" stroke="#3B82F6" strokeWidth={2} name="Точность %" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="h-full flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Распределение прогнозов по типам</h3>
                <p className="text-xs text-slate-600 mb-4">Активные прогнозы</p>
                <div className="flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { type: 'Объемы', count: 12 },
                      { type: 'Сроки', count: 8 },
                      { type: 'Нагрузка', count: 15 },
                      { type: 'Аномалии', count: 10 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="type" stroke="#64748B" style={{ fontSize: '10px' }} />
                      <YAxis stroke="#64748B" style={{ fontSize: '10px' }} />
                      <Tooltip />
                      <Bar dataKey="count" name="Количество" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            {/* Key Metrics */}
            <Card className="h-full">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Ключевые метрики</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-slate-600 mb-2">Всего прогнозов</p>
                  <p className="text-4xl font-bold text-slate-900">45</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <TrendingUpOutlined sx={{ fontSize: 12 }} className="mr-1" />
                    +8 за неделю
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-600 mb-2">Средняя точность</p>
                  <p className="text-4xl font-bold text-blue-600">89.3%</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <TrendingUpOutlined sx={{ fontSize: 12 }} className="mr-1" />
                    +1.2% за месяц
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-600 mb-2">Активных моделей</p>
                  <p className="text-4xl font-bold text-slate-900">6</p>
                  <p className="text-xs text-slate-600 mt-1">2 в обучении</p>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-600 mb-2">Insights за неделю</p>
                  <p className="text-4xl font-bold text-purple-600">124</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <TrendingUpOutlined sx={{ fontSize: 12 }} className="mr-1" />
                    +23 к прошлой неделе
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Agent 6 - Connections Tab */}
      {activeTab === 'connections' && agent?.id === 6 && (
        <div className="space-y-6">
          {/* Connection 1: 1C */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <StorageOutlined sx={{ fontSize: 20 }} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">1С: Бухгалтерия 8.3</h3>
                  <p className="text-sm text-slate-600">Синхронизация справочников, документов и статусов через REST/OData API</p>
                </div>
              </div>
              <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                <span>Подключено</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">URL сервера:</span>
                <span className="text-sm font-medium text-slate-900">http://192.168.1.10/accounting</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Интервал синхр.:</span>
                <span className="text-sm font-medium text-slate-900">5 минут</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Протокол:</span>
                <span className="text-sm font-medium text-slate-900">OData v4</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Timeout:</span>
                <span className="text-sm font-medium text-slate-900">30 секунд</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Версия 1С:</span>
                <span className="text-sm font-medium text-slate-900">8.3.24.1714</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Retry attempts:</span>
                <span className="text-sm font-medium text-slate-900">3</span>
              </div>
              <div></div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">API Endpoints (6)</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Справочник контрагентов</p>
                    <p className="text-xs text-slate-600 font-mono">/odata/standard.odata/Catalog_Контрагенты</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">GET</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Справочник номенклатура</p>
                    <p className="text-xs text-slate-600 font-mono">/odata/standard.odata/Catalog_Номенклатура</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">GET</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Создание документа</p>
                    <p className="text-xs text-slate-600 font-mono">/odata/standard.odata/Document_ПоступлениеТоваров</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">POST</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={() => handleConnectionTest('1С: Бухгалтерия 8.3', '1c')}>Тест подключения</Button>
              <Button variant="primary" size="sm" onClick={() => handleConnectionConfigure('1С: Бухгалтерия 8.3', '1c')}>Настроить</Button>
            </div>
          </Card>

          {/* Connection 2: ESF */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DescriptionOutlined sx={{ fontSize: 20 }} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">ЭСФ (Налоговая служба КР)</h3>
                  <p className="text-sm text-slate-600">Формирование, отправка и получение электронных счетов-фактур</p>
                </div>
              </div>
              <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                <span>Подключено</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">URL портала:</span>
                <span className="text-sm font-medium text-slate-900">https://esf.sts.kg/api</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Идентификация:</span>
                <span className="text-sm font-medium text-slate-900">0123456789123</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Протокол:</span>
                <span className="text-sm font-medium text-slate-900">REST API v2.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Автоотправка:</span>
                <span className="text-sm font-medium text-slate-900">Включена</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Сертификат ЭЦП:</span>
                <span className="text-sm font-medium text-slate-900">Действителен до 15.08.2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">AI валидация:</span>
                <span className="text-sm font-medium text-slate-900">Включена</span>
              </div>
              <div></div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">API Endpoints (6)</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Отправка ЭСФ</p>
                    <p className="text-xs text-slate-600 font-mono">/v2/esf/send</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">POST</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Получение входящих ЭСФ</p>
                    <p className="text-xs text-slate-600 font-mono">/v2/esf/incoming</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">GET</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Проверка статуса</p>
                    <p className="text-xs text-slate-600 font-mono">/v2/esf/status/{'{id}'}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">GET</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={() => handleConnectionTest('ЭСФ (Налоговая служба КР)', 'esf')}>Тест подключения</Button>
              <Button variant="primary" size="sm" onClick={() => handleConnectionConfigure('ЭСФ (Налоговая служба КР)', 'esf')}>Настроить</Button>
            </div>
          </Card>

          {/* Connection 3: ETTN */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DescriptionOutlined sx={{ fontSize: 20 }} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">ЭТТН (ГНС КР)</h3>
                  <p className="text-sm text-slate-600">Получение электронных товарно-транспортных накладных</p>
                </div>
              </div>
              <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                <span>Подключено</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">URL портала:</span>
                <span className="text-sm font-medium text-slate-900">https://ettn.sts.kg/api</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Идентификация:</span>
                <span className="text-sm font-medium text-slate-900">0123456789123</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Протокол:</span>
                <span className="text-sm font-medium text-slate-900">REST API v1.5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Автосопоставление:</span>
                <span className="text-sm font-medium text-slate-900">Включено</span>
              </div>
              <div></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Интервал опроса:</span>
                <span className="text-sm font-medium text-slate-900">10 минут</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">AI сверка:</span>
                <span className="text-sm font-medium text-slate-900">Включено</span>
              </div>
              <div></div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">API Endpoints (4)</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Получение новых ЭТТН</p>
                    <p className="text-xs text-slate-600 font-mono">/v1/ettn/incoming</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">GET</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Подтверждение получения</p>
                    <p className="text-xs text-slate-600 font-mono">/v1/ettn/confirm/{'{id}'}</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">POST</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={() => handleConnectionTest('ЭТТН (ГНС КР)', 'ettn')}>Тест подключения</Button>
              <Button variant="primary" size="sm" onClick={() => handleConnectionConfigure('ЭТТН (ГНС КР)', 'ettn')}>Настроить</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Agent 6 - Sync Tab */}
      {activeTab === 'sync' && agent?.id === 6 && (
        <div className="space-y-6">
          {/* Two Column Layout */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Schedule */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Расписание синхронизации</h3>
              <div className="space-y-4">
                {/* Schedule 1: 1C Справочники */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">1С: Справочники</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600 mb-1">Интервал</p>
                      <p className="font-semibold text-slate-900">5 минут</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Последний запуск</p>
                      <p className="font-semibold text-slate-900">15:42:18</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Следующий</p>
                      <p className="font-semibold text-slate-900">15:47:18</p>
                    </div>
                  </div>
                </div>

                {/* Schedule 2: 1C Документы */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">1С: Документы</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600 mb-1">Интервал</p>
                      <p className="font-semibold text-slate-900">5 минут</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Последний запуск</p>
                      <p className="font-semibold text-slate-900">15:37:05</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Следующий</p>
                      <p className="font-semibold text-slate-900">15:42:05</p>
                    </div>
                  </div>
                </div>

                {/* Schedule 3: ЭСФ Отправка */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">ЭСФ: Отправка</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600 mb-1">Интервал</p>
                      <p className="font-semibold text-slate-900">15 минут</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Последний запуск</p>
                      <p className="font-semibold text-slate-900">15:30:00</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Следующий</p>
                      <p className="font-semibold text-slate-900">15:45:00</p>
                    </div>
                  </div>
                </div>

                {/* Schedule 4: ЭТТН Получение */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">ЭТТН: Получение</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600 mb-1">Интервал</p>
                      <p className="font-semibold text-slate-900">10 минут</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Последний запуск</p>
                      <p className="font-semibold text-slate-900">15:40:00</p>
                    </div>
                    <div>
                      <p className="text-slate-600 mb-1">Следующий</p>
                      <p className="font-semibold text-slate-900">15:50:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Right Column - Current Tasks */}
            <Card>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Текущие задачи</h3>
              <div className="space-y-4">
                {/* Task 1: In Progress */}
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">1С: Синхронизация справочников</p>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">⚡ Выполняется</span>
                  </div>
                  <div className="mb-2">
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>47 из 72 записей</span>
                    <span>Осталось: ~30 сек</span>
                  </div>
                </div>

                {/* Task 2: Completed */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">ЭСФ: Отправка счетов-фактур</p>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">✓ Завершено</span>
                  </div>
                  <div className="mb-2">
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>12 отправлено</span>
                    <span>Время: 45 сек</span>
                  </div>
                </div>

                {/* Task 3: Waiting */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-900">ЭТТН: Проверка новых накладных</p>
                    <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded">⏱ Ожидание</span>
                  </div>
                  <div className="mb-2">
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-slate-400 h-2 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Запуск через: 5 мин</span>
                    <span></span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Agent 1 - Activity Logs Tab */}
      {activeTab === 'logs' && agent?.id === 1 && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Логи активности</h3>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <select className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="all">Все действия</option>
                    <option value="classification">Классификация</option>
                    <option value="extraction">Извлечение данных</option>
                    <option value="validation">Валидация</option>
                    <option value="error">Ошибки</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div className="relative">
                  <select className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="1h">Последний час</option>
                    <option value="6h">Последние 6 часов</option>
                    <option value="24h">Последние 24 часа</option>
                    <option value="7d">Последние 7 дней</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <FileDownloadOutlined sx={{ fontSize: 16 }} className="mr-1" />
                  Экспорт
                </Button>
              </div>
            </div>

            {/* Activity Logs Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Время</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Действие</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Документ</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Результат</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Время обработки</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:32:15</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
                        Классификация
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Договор №2024-789</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Тип: Договор поставки (98.5%)</td>
                    <td className="py-3 px-4 text-sm text-slate-600">1.8с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:31:42</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-purple-100 text-purple-700 text-xs font-medium">
                        Извлечение данных
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Счёт-фактура №SF-2024-456</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Извлечено 12 полей</td>
                    <td className="py-3 px-4 text-sm text-slate-600">2.4с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:30:18</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-orange-100 text-orange-700 text-xs font-medium">
                        Валидация
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Акт выполненных работ №123</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Предупреждение: отсутствует печать</td>
                    <td className="py-3 px-4 text-sm text-slate-600">1.2с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></span>
                        Предупреждение
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:28:55</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
                        Классификация
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Приказ о приеме на работу</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Тип: Кадровый документ (99.2%)</td>
                    <td className="py-3 px-4 text-sm text-slate-600">1.5с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:27:30</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-purple-100 text-purple-700 text-xs font-medium">
                        Извлечение данных
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Договор аренды №AR-2024-15</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Извлечено 18 полей</td>
                    <td className="py-3 px-4 text-sm text-slate-600">3.1с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:25:12</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-red-100 text-red-700 text-xs font-medium">
                        Ошибка
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Неизвестный файл.pdf</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Не удалось распознать формат</td>
                    <td className="py-3 px-4 text-sm text-slate-600">0.8с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                        Ошибка
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:23:45</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
                        Классификация
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Служебная записка №СЗ-847</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Тип: Внутренний документ (97.8%)</td>
                    <td className="py-3 px-4 text-sm text-slate-600">1.3с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-600">14:21:33</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-purple-100 text-purple-700 text-xs font-medium">
                        Извлечение данных
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">Накладная №ТН-2024-1892</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Извлечено 24 поля</td>
                    <td className="py-3 px-4 text-sm text-slate-600">2.7с</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                        Успешно
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600">Показано 1-8 из 1,247 записей</p>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  Назад
                </button>
                <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg">1</button>
                <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">2</button>
                <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">3</button>
                <span className="text-slate-400">...</span>
                <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">156</button>
                <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  Далее
                </button>
              </div>
            </div>
          </Card>

          {/* Statistics Cards */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="text-sm text-slate-500 mb-1">Обработано сегодня</div>
              <div className="text-2xl font-bold text-slate-900">156</div>
              <div className="flex items-center mt-1 text-green-600 text-xs">
                <TrendingUpOutlined sx={{ fontSize: 14 }} className="mr-1" />
                +12% к вчера
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-slate-500 mb-1">Успешных</div>
              <div className="text-2xl font-bold text-green-600">152</div>
              <div className="text-xs text-slate-500 mt-1">97.4% от общего</div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-slate-500 mb-1">Предупреждений</div>
              <div className="text-2xl font-bold text-yellow-600">3</div>
              <div className="text-xs text-slate-500 mt-1">Требуют внимания</div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-slate-500 mb-1">Ошибок</div>
              <div className="text-2xl font-bold text-red-600">1</div>
              <div className="text-xs text-slate-500 mt-1">0.6% от общего</div>
            </Card>
          </div>
        </div>
      )}

      {/* Agent 6 - Logs Tab */}
      {activeTab === 'logs' && agent?.id === 6 && (
        <div className="space-y-6">
          {/* Logs Section */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Логи интеграций</h3>

            {/* Filters */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <select
                  value={logSystemFilter}
                  onChange={(e) => setLogSystemFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все системы</option>
                  <option value="1C">1C Бухгалтерия</option>
                  <option value="ЭСФ">ЭСФ</option>
                  <option value="ЭТТН">ЭТТН</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={logLevelFilter}
                  onChange={(e) => setLogLevelFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все уровни</option>
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="INFO">INFO</option>
                  <option value="WARNING">WARNING</option>
                  <option value="ERROR">ERROR</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <select
                  value={logTimeFilter}
                  onChange={(e) => setLogTimeFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="1h">Последний час</option>
                  <option value="6h">Последние 6 часов</option>
                  <option value="24h">Последние 24 часа</option>
                  <option value="7d">Последние 7 дней</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Logs Display */}
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 max-h-[600px] overflow-y-auto">
              {filteredLogs.map((log, idx) => (
                <div key={idx} className="mb-4 last:mb-0">
                  <div className="flex items-start space-x-2">
                    <span className="text-slate-500">[{log.time}]</span>
                    <span className={`font-semibold ${
                      log.level === 'SUCCESS' ? 'text-green-400' :
                      log.level === 'INFO' ? 'text-blue-400' :
                      log.level === 'WARNING' ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>[{log.level}]</span>
                    <span className={`font-semibold ${
                      log.system === '1C' ? 'text-cyan-400' :
                      log.system === 'ЭСФ' ? 'text-green-400' :
                      'text-purple-400'
                    }`}>[{log.system}]</span>
                    <span className="flex-1">{log.message}</span>
                  </div>
                  {log.details && (
                    <div className="ml-4 mt-1 text-slate-400 whitespace-pre-line">
                      {log.details}
                    </div>
                  )}
                </div>
              ))}
              {filteredLogs.length === 0 && (
                <div className="text-center text-slate-500 py-8">
                  Нет логов, соответствующих выбранным фильтрам
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Model Modal */}
      <Modal
        isOpen={showModelModal}
        onClose={() => !isUpdating && !isTraining && !isReindexing && !isOptimizing && setShowModelModal(false)}
        title={
          modalMode === 'update'
            ? (isUpdating ? 'Обновление модели' : 'Обновить модель')
            : modalMode === 'configure'
            ? 'Настройки модели'
            : modalMode === 'reindex'
            ? (isReindexing ? 'Переиндексация' : 'Переиндексировать')
            : modalMode === 'optimize'
            ? (isOptimizing ? 'Оптимизация' : 'Оптимизировать базу')
            : (isTraining ? 'Дообучение модели' : 'Дообучить модель')
        }
        maxWidth="md"
      >
        {selectedModel && (
          <div className="space-y-6">
            {/* UPDATE MODE */}
            {modalMode === 'update' && (
              <>
                {!isUpdating ? (
                  <>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-bold text-slate-900">{selectedModel.name}</h4>
                        <Badge variant="info" size="sm">Текущая: {selectedModel.version}</Badge>
                      </div>
                      <p className="text-xs text-slate-600 mb-4">
                        Доступна новая версия модели с улучшенной точностью и производительностью.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">Новая версия:</span>
                          <span className="font-semibold text-slate-900">
                            {selectedModel.version.replace(/[\d.]+/, (m) => {
                              const parts = m.split('.');
                              parts[parts.length - 1] = String(parseInt(parts[parts.length - 1]) + 1);
                              return parts.join('.');
                            })}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">Размер обновления:</span>
                          <span className="font-semibold text-slate-900">~45 МБ</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">Время обновления:</span>
                          <span className="font-semibold text-slate-900">~2-3 минуты</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Что нового:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-500 mt-0.5" />
                          <span className="text-xs text-slate-600">Улучшена точность распознавания на 2.3%</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-500 mt-0.5" />
                          <span className="text-xs text-slate-600">Оптимизирована скорость обработки</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-500 mt-0.5" />
                          <span className="text-xs text-slate-600">Добавлена поддержка новых типов документов</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start space-x-2">
                      <WarningAmberOutlined sx={{ fontSize: 18 }} className="text-amber-500 mt-0.5" />
                      <p className="text-xs text-amber-800">
                        Во время обновления модель будет временно недоступна.
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowModelModal(false)}>
                        Отмена
                      </Button>
                      <Button variant="primary" className="flex-1" onClick={startModelUpdate}>
                        Обновить
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center py-4">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                        <StorageOutlined sx={{ fontSize: 32 }} className="text-blue-600 animate-pulse" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">Обновление {selectedModel.name}</h4>
                      <p className="text-sm text-slate-600 mb-6">Пожалуйста, не закрывайте это окно</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Прогресс</span>
                        <span className="font-semibold text-slate-900">{Math.round(updateProgress)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div className="bg-blue-600 h-3 rounded-full transition-all duration-300" style={{ width: `${updateProgress}%` }} />
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={updateProgress > 10 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Загрузка обновления...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={updateProgress > 40 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Проверка целостности...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={updateProgress > 70 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Установка модели...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={updateProgress >= 100 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Завершение...</span>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* CONFIGURE MODE */}
            {modalMode === 'configure' && (
              <>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-slate-900">{selectedModel.name}</h4>
                    <Badge variant="success" size="sm">АКТИВНА</Badge>
                  </div>
                  <p className="text-xs text-slate-600">{selectedModel.version}</p>
                </div>

                {/* Language Settings */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">Поддерживаемые языки</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ocrLanguages.includes('ru')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setOcrLanguages([...ocrLanguages, 'ru']);
                          } else {
                            setOcrLanguages(ocrLanguages.filter(l => l !== 'ru'));
                          }
                        }}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-900">Русский</span>
                    </label>
                    <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ocrLanguages.includes('en')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setOcrLanguages([...ocrLanguages, 'en']);
                          } else {
                            setOcrLanguages(ocrLanguages.filter(l => l !== 'en'));
                          }
                        }}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-900">Английский</span>
                    </label>
                    <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ocrLanguages.includes('ky')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setOcrLanguages([...ocrLanguages, 'ky']);
                          } else {
                            setOcrLanguages(ocrLanguages.filter(l => l !== 'ky'));
                          }
                        }}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-900">Кыргызский</span>
                    </label>
                  </div>
                </div>

                {/* DPI Settings */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">Минимальное разрешение (DPI)</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="72"
                      max="300"
                      value={ocrDpi}
                      onChange={(e) => setOcrDpi(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>72 DPI</span>
                      <span className="font-semibold text-slate-900">{ocrDpi} DPI</span>
                      <span>300 DPI</span>
                    </div>
                  </div>
                </div>

                {/* Processing Options */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">Параметры обработки</h4>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                      <div>
                        <span className="text-sm text-slate-900">Автоповорот страниц</span>
                        <p className="text-xs text-slate-600">Автоматически определять и корректировать ориентацию</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={ocrAutoRotate}
                        onChange={(e) => setOcrAutoRotate(e.target.checked)}
                        className="rounded text-blue-600"
                      />
                    </label>
                    <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                      <div>
                        <span className="text-sm text-slate-900">Удаление шума</span>
                        <p className="text-xs text-slate-600">Очистка изображения от артефактов сканирования</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={ocrRemoveNoise}
                        onChange={(e) => setOcrRemoveNoise(e.target.checked)}
                        className="rounded text-blue-600"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowModelModal(false)}>
                    Отмена
                  </Button>
                  <Button variant="primary" className="flex-1" onClick={saveConfiguration}>
                    Сохранить
                  </Button>
                </div>
              </>
            )}

            {/* TRAIN MODE */}
            {modalMode === 'train' && (
              <>
                {!isTraining ? (
                  <>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-bold text-slate-900">{selectedModel.name}</h4>
                        <Badge variant="info" size="sm">{selectedModel.version}</Badge>
                      </div>
                      <p className="text-xs text-slate-600">
                        Дообучение модели позволяет улучшить её работу на ваших данных.
                      </p>
                    </div>

                    {/* Dataset Selection */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Набор данных для обучения</h4>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="dataset"
                            value="current"
                            checked={trainingDataset === 'current'}
                            onChange={(e) => setTrainingDataset(e.target.value)}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Текущие документы</span>
                            <p className="text-xs text-slate-600">1,247 документов в системе</p>
                          </div>
                        </label>
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="dataset"
                            value="validated"
                            checked={trainingDataset === 'validated'}
                            onChange={(e) => setTrainingDataset(e.target.value)}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Только проверенные</span>
                            <p className="text-xs text-slate-600">842 документа с подтверждённой разметкой</p>
                          </div>
                        </label>
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="dataset"
                            value="new"
                            checked={trainingDataset === 'new'}
                            onChange={(e) => setTrainingDataset(e.target.value)}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Новые документы</span>
                            <p className="text-xs text-slate-600">405 документов за последний месяц</p>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Training Parameters */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Параметры обучения</h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-600">Количество эпох</span>
                            <span className="font-semibold text-slate-900">{trainingEpochs}</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="50"
                            value={trainingEpochs}
                            onChange={(e) => setTrainingEpochs(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-600">Скорость обучения</span>
                            <span className="font-semibold text-slate-900">{trainingLearningRate}</span>
                          </div>
                          <input
                            type="range"
                            min="0.0001"
                            max="0.01"
                            step="0.0001"
                            value={trainingLearningRate}
                            onChange={(e) => setTrainingLearningRate(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start space-x-2">
                      <InfoOutlined sx={{ fontSize: 18 }} className="text-blue-500 mt-0.5" />
                      <p className="text-xs text-blue-800">
                        Расчётное время обучения: ~{Math.ceil(trainingEpochs * 1.5)} минут. Модель будет доступна во время обучения.
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowModelModal(false)}>
                        Отмена
                      </Button>
                      <Button variant="primary" className="flex-1" onClick={startModelTraining}>
                        Начать обучение
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center py-4">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                        <StorageOutlined sx={{ fontSize: 32 }} className="text-purple-600 animate-pulse" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">Дообучение {selectedModel.name}</h4>
                      <p className="text-sm text-slate-600 mb-6">Модель обучается на выбранном наборе данных</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Прогресс обучения</span>
                        <span className="font-semibold text-slate-900">{Math.round(trainingProgress)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div className="bg-purple-600 h-3 rounded-full transition-all duration-300" style={{ width: `${trainingProgress}%` }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Эпоха:</span>
                        <span className="font-semibold text-slate-900">{Math.ceil(trainingProgress / 100 * trainingEpochs)} / {trainingEpochs}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Loss:</span>
                        <span className="font-semibold text-slate-900">{(0.5 - trainingProgress * 0.004).toFixed(4)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Точность:</span>
                        <span className="font-semibold text-green-600">{(92.5 + trainingProgress * 0.05).toFixed(1)}%</span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={trainingProgress > 5 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Загрузка данных...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={trainingProgress > 20 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Подготовка модели...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={trainingProgress > 30 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Обучение...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={trainingProgress > 90 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Валидация результатов...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={trainingProgress >= 100 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Сохранение модели...</span>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* REINDEX MODE */}
            {modalMode === 'reindex' && (
              <>
                {!isReindexing ? (
                  <>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-bold text-slate-900">{selectedModel.name}</h4>
                        <Badge variant="success" size="sm">АКТИВНА</Badge>
                      </div>
                      <p className="text-xs text-slate-600">
                        Переиндексация обновит векторные представления всех документов.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-slate-900">15,247</p>
                        <p className="text-xs text-slate-600">Документов</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-slate-900">2.4 ГБ</p>
                        <p className="text-xs text-slate-600">Размер индекса</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-slate-900">~8 мин</p>
                        <p className="text-xs text-slate-600">Время</p>
                      </div>
                    </div>

                    {/* Scope Selection */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Область переиндексации</h4>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="reindexScope"
                            value="all"
                            checked={reindexScope === 'all'}
                            onChange={(e) => setReindexScope(e.target.value as 'all' | 'new' | 'failed')}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Все документы</span>
                            <p className="text-xs text-slate-600">Полная переиндексация (15,247 документов)</p>
                          </div>
                        </label>
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="reindexScope"
                            value="new"
                            checked={reindexScope === 'new'}
                            onChange={(e) => setReindexScope(e.target.value as 'all' | 'new' | 'failed')}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Только новые</span>
                            <p className="text-xs text-slate-600">Документы за последнюю неделю (247 документов)</p>
                          </div>
                        </label>
                        <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="reindexScope"
                            value="failed"
                            checked={reindexScope === 'failed'}
                            onChange={(e) => setReindexScope(e.target.value as 'all' | 'new' | 'failed')}
                            className="text-blue-600"
                          />
                          <div>
                            <span className="text-sm text-slate-900">Ошибочные</span>
                            <p className="text-xs text-slate-600">Документы с ошибками индексации (12 документов)</p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start space-x-2">
                      <WarningAmberOutlined sx={{ fontSize: 18 }} className="text-amber-500 mt-0.5" />
                      <p className="text-xs text-amber-800">
                        Во время переиндексации поиск будет работать по старому индексу.
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowModelModal(false)}>
                        Отмена
                      </Button>
                      <Button variant="primary" className="flex-1" onClick={startReindexing}>
                        Начать
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center py-4">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cyan-100 flex items-center justify-center">
                        <SearchOutlined sx={{ fontSize: 32 }} className="text-cyan-600 animate-pulse" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">Переиндексация документов</h4>
                      <p className="text-sm text-slate-600 mb-6">Создаются векторные представления</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Прогресс</span>
                        <span className="font-semibold text-slate-900">{Math.round(reindexProgress)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div className="bg-cyan-600 h-3 rounded-full transition-all duration-300" style={{ width: `${reindexProgress}%` }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Обработано документов:</span>
                        <span className="font-semibold text-slate-900">{Math.round(reindexProgress * 152.47)} / 15,247</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Скорость:</span>
                        <span className="font-semibold text-slate-900">~32 док/сек</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Осталось:</span>
                        <span className="font-semibold text-slate-900">~{Math.ceil((100 - reindexProgress) * 0.08)} мин</span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={reindexProgress > 5 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Подключение к базе...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={reindexProgress > 15 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Загрузка документов...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={reindexProgress > 30 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Генерация эмбеддингов...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={reindexProgress > 85 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Обновление индекса...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={reindexProgress >= 100 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Завершение...</span>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* OPTIMIZE MODE */}
            {modalMode === 'optimize' && (
              <>
                {!isOptimizing ? (
                  <>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-bold text-slate-900">{selectedModel.name}</h4>
                        <Badge variant="success" size="sm">АКТИВНА</Badge>
                      </div>
                      <p className="text-xs text-slate-600">
                        Оптимизация улучшит производительность и уменьшит размер базы.
                      </p>
                    </div>

                    {/* Current Stats */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Текущее состояние</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-600 mb-1">Размер индекса</p>
                          <p className="text-lg font-bold text-slate-900">2.4 ГБ</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-600 mb-1">Latency</p>
                          <p className="text-lg font-bold text-slate-900">~150ms</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-600 mb-1">Фрагментация</p>
                          <p className="text-lg font-bold text-orange-500">23%</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-600 mb-1">Устаревших записей</p>
                          <p className="text-lg font-bold text-orange-500">1,247</p>
                        </div>
                      </div>
                    </div>

                    {/* Optimization Options */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">Параметры оптимизации</h4>
                      <div className="space-y-2">
                        <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <div>
                            <span className="text-sm text-slate-900">Сжатие данных</span>
                            <p className="text-xs text-slate-600">Уменьшение размера индекса</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={optimizeCompact}
                            onChange={(e) => setOptimizeCompact(e.target.checked)}
                            className="rounded text-blue-600"
                          />
                        </label>
                        <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                          <div>
                            <span className="text-sm text-slate-900">Перестройка индекса</span>
                            <p className="text-xs text-slate-600">Полная реорганизация структуры (дольше)</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={optimizeRebuildIndex}
                            onChange={(e) => setOptimizeRebuildIndex(e.target.checked)}
                            className="rounded text-blue-600"
                          />
                        </label>
                      </div>
                    </div>

                    {/* Expected Results */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <h4 className="text-xs font-bold text-green-800 mb-2">Ожидаемый результат:</h4>
                      <div className="space-y-1">
                        <p className="text-xs text-green-700">• Размер: 2.4 ГБ → ~2.1 ГБ (-12%)</p>
                        <p className="text-xs text-green-700">• Latency: ~150ms → ~120ms (-20%)</p>
                        <p className="text-xs text-green-700">• Фрагментация: 23% → 0%</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowModelModal(false)}>
                        Отмена
                      </Button>
                      <Button variant="primary" className="flex-1" onClick={startOptimizing}>
                        Оптимизировать
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center py-4">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
                        <StorageOutlined sx={{ fontSize: 32 }} className="text-emerald-600 animate-pulse" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">Оптимизация базы данных</h4>
                      <p className="text-sm text-slate-600 mb-6">Улучшение производительности</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Прогресс</span>
                        <span className="font-semibold text-slate-900">{Math.round(optimizeProgress)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div className="bg-emerald-600 h-3 rounded-full transition-all duration-300" style={{ width: `${optimizeProgress}%` }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Освобождено:</span>
                        <span className="font-semibold text-green-600">{(optimizeProgress * 3).toFixed(0)} МБ</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Удалено устаревших:</span>
                        <span className="font-semibold text-slate-900">{Math.round(optimizeProgress * 12.47)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Текущий Latency:</span>
                        <span className="font-semibold text-green-600">{Math.round(150 - optimizeProgress * 0.3)}ms</span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={optimizeProgress > 5 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Анализ структуры...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={optimizeProgress > 20 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Удаление устаревших записей...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={optimizeProgress > 50 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Сжатие данных...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={optimizeProgress > 80 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Реорганизация индекса...</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className={optimizeProgress >= 100 ? 'text-green-500' : 'text-slate-300'} />
                        <span>Завершение...</span>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </Modal>

      {/* Report Modal */}
      <Modal
        isOpen={showReportModal}
        onClose={() => !isGeneratingReport && setShowReportModal(false)}
        title={reportReady ? 'Отчет готов' : isGeneratingReport ? 'Формирование отчета' : 'Сформировать отчет'}
        size="md"
      >
        {!isGeneratingReport && !reportReady ? (
          <div className="space-y-6">
            {/* Report Info */}
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h4 className="text-sm font-semibold text-slate-900 mb-1">{selectedReport?.name}</h4>
              <p className="text-xs text-slate-600">{selectedReport?.description}</p>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Период отчета</label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">С</label>
                  <input
                    type="date"
                    value={reportDateFrom}
                    onChange={(e) => setReportDateFrom(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">По</label>
                  <input
                    type="date"
                    value={reportDateTo}
                    onChange={(e) => setReportDateTo(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Format Selection */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Формат отчета</label>
              <div className="grid grid-cols-3 gap-3">
                <label className={`flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${reportFormat === 'pdf' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <input
                    type="radio"
                    name="format"
                    value="pdf"
                    checked={reportFormat === 'pdf'}
                    onChange={() => setReportFormat('pdf')}
                    className="sr-only"
                  />
                  <DescriptionOutlined sx={{ fontSize: 28 }} className={reportFormat === 'pdf' ? 'text-blue-600' : 'text-slate-400'} />
                  <span className={`text-sm font-medium mt-2 ${reportFormat === 'pdf' ? 'text-blue-600' : 'text-slate-600'}`}>PDF</span>
                  <span className="text-xs text-slate-500">Для печати</span>
                </label>
                <label className={`flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${reportFormat === 'xlsx' ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <input
                    type="radio"
                    name="format"
                    value="xlsx"
                    checked={reportFormat === 'xlsx'}
                    onChange={() => setReportFormat('xlsx')}
                    className="sr-only"
                  />
                  <TableChartOutlined sx={{ fontSize: 28 }} className={reportFormat === 'xlsx' ? 'text-green-600' : 'text-slate-400'} />
                  <span className={`text-sm font-medium mt-2 ${reportFormat === 'xlsx' ? 'text-green-600' : 'text-slate-600'}`}>Excel</span>
                  <span className="text-xs text-slate-500">Для анализа</span>
                </label>
                <label className={`flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${reportFormat === 'csv' ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <input
                    type="radio"
                    name="format"
                    value="csv"
                    checked={reportFormat === 'csv'}
                    onChange={() => setReportFormat('csv')}
                    className="sr-only"
                  />
                  <DataObjectOutlined sx={{ fontSize: 28 }} className={reportFormat === 'csv' ? 'text-orange-600' : 'text-slate-400'} />
                  <span className={`text-sm font-medium mt-2 ${reportFormat === 'csv' ? 'text-orange-600' : 'text-slate-600'}`}>CSV</span>
                  <span className="text-xs text-slate-500">Для импорта</span>
                </label>
              </div>
            </div>

            {/* Estimated Info */}
            <div className="p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Ожидаемое время формирования:</span>
                <span className="font-semibold text-slate-900">~15 сек</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-slate-600">Примерное количество записей:</span>
                <span className="font-semibold text-slate-900">~2,500</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowReportModal(false)}>
                Отмена
              </Button>
              <Button variant="primary" className="flex-1" onClick={startReportGeneration}>
                <AssignmentOutlined sx={{ fontSize: 18 }} className="mr-2" />
                Сформировать
              </Button>
            </div>
          </div>
        ) : isGeneratingReport ? (
          <div className="space-y-6">
            {/* Progress View */}
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                <AssignmentOutlined sx={{ fontSize: 32 }} className="text-blue-600 animate-pulse" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{selectedReport?.name}</h4>
              <p className="text-sm text-slate-600 mb-2">Формирование отчета</p>
              <p className="text-xs text-slate-500">
                Период: {new Date(reportDateFrom).toLocaleDateString('ru-RU')} - {new Date(reportDateTo).toLocaleDateString('ru-RU')}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Прогресс</span>
                <span className="font-semibold text-slate-900">{Math.round(reportProgress)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${reportProgress}%` }}
                />
              </div>
            </div>

            {/* Status Steps */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600" />
                <span className="text-sm text-slate-600">Загрузка данных</span>
              </div>
              <div className="flex items-center space-x-2">
                {reportProgress > 30 ? (
                  <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                )}
                <span className="text-sm text-slate-600">Обработка записей</span>
              </div>
              <div className="flex items-center space-x-2">
                {reportProgress > 60 ? (
                  <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                )}
                <span className="text-sm text-slate-600">Генерация документа</span>
              </div>
              <div className="flex items-center space-x-2">
                {reportProgress >= 100 ? (
                  <CheckCircleOutlined sx={{ fontSize: 16 }} className="text-green-600" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                )}
                <span className="text-sm text-slate-600">Финализация</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Success View */}
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircleOutlined sx={{ fontSize: 32 }} className="text-green-600" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Отчет готов!</h4>
              <p className="text-sm text-slate-600">{selectedReport?.name}</p>
            </div>

            {/* File Info */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  reportFormat === 'pdf' ? 'bg-red-100' : reportFormat === 'xlsx' ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  {reportFormat === 'pdf' ? (
                    <DescriptionOutlined sx={{ fontSize: 24 }} className="text-red-600" />
                  ) : reportFormat === 'xlsx' ? (
                    <TableChartOutlined sx={{ fontSize: 24 }} className="text-green-600" />
                  ) : (
                    <DataObjectOutlined sx={{ fontSize: 24 }} className="text-orange-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {selectedReport?.name?.replace(/\s+/g, '_')}_{reportDateFrom}_to_{reportDateTo}.{reportFormat}
                  </p>
                  <p className="text-xs text-slate-500">
                    {reportFormat === 'pdf' ? '~2.4 MB' : reportFormat === 'xlsx' ? '~1.8 MB' : '~0.9 MB'} • 2,547 записей
                  </p>
                </div>
              </div>
            </div>

            {/* Report Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">2,547</p>
                <p className="text-xs text-slate-600">Записей</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-600">100%</p>
                <p className="text-xs text-slate-600">Обработано</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowReportModal(false)}>
                Закрыть
              </Button>
              <Button variant="primary" className="flex-1" onClick={downloadReport}>
                <DownloadOutlined sx={{ fontSize: 18 }} className="mr-2" />
                Скачать
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Connection Modal */}
      <Modal
        isOpen={showConnectionModal}
        onClose={() => !isTestingConnection && setShowConnectionModal(false)}
        title={connectionModalMode === 'configure' ? 'Настройка подключения' : 'Тест подключения'}
        size="md"
      >
        {connectionModalMode === 'configure' ? (
          <div className="space-y-6">
            {/* Connection Info */}
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h4 className="text-sm font-semibold text-slate-900 mb-1">{selectedConnection?.name}</h4>
              <p className="text-xs text-slate-600">Настройка параметров подключения</p>
            </div>

            {/* URL */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">URL сервера</label>
              <input
                type="text"
                value={connectionUrl}
                onChange={(e) => setConnectionUrl(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="http://192.168.1.10/accounting"
              />
            </div>

            {/* Timeout and Retries */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Timeout (сек)</label>
                <input
                  type="number"
                  value={connectionTimeout}
                  onChange={(e) => setConnectionTimeout(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="5"
                  max="120"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Повторных попыток</label>
                <input
                  type="number"
                  value={connectionRetries}
                  onChange={(e) => setConnectionRetries(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                  max="10"
                />
              </div>
            </div>

            {/* Sync Interval */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Интервал синхронизации: {connectionSyncInterval} мин
              </label>
              <input
                type="range"
                value={connectionSyncInterval}
                onChange={(e) => setConnectionSyncInterval(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                min="1"
                max="60"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1 мин</span>
                <span>30 мин</span>
                <span>60 мин</span>
              </div>
            </div>

            {/* Options */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Дополнительные настройки</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Автоматическое переподключение</p>
                    <p className="text-xs text-slate-600">Восстанавливать соединение при разрыве</p>
                  </div>
                </label>
                <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Логирование запросов</p>
                    <p className="text-xs text-slate-600">Сохранять все запросы и ответы API</p>
                  </div>
                </label>
                <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Режим отладки</p>
                    <p className="text-xs text-slate-600">Подробные сообщения об ошибках</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowConnectionModal(false)}>
                Отмена
              </Button>
              <Button variant="primary" className="flex-1" onClick={saveConnectionSettings}>
                <CheckCircleOutlined sx={{ fontSize: 18 }} className="mr-2" />
                Сохранить
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Connection Info */}
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h4 className="text-sm font-semibold text-slate-900 mb-1">{selectedConnection?.name}</h4>
              <p className="text-xs text-slate-600">Проверка доступности и работоспособности</p>
            </div>

            {!isTestingConnection && testConnectionResult === null ? (
              <>
                {/* Test Info */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                    <StorageOutlined sx={{ fontSize: 32 }} className="text-slate-400" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Готов к тестированию</h4>
                  <p className="text-sm text-slate-600">Будет выполнена проверка подключения к серверу</p>
                </div>

                {/* Test Steps */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900 mb-3">Этапы проверки:</p>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">1</span>
                      <span>Проверка доступности сервера</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">2</span>
                      <span>Проверка аутентификации</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">3</span>
                      <span>Тестовый запрос к API</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">4</span>
                      <span>Проверка скорости ответа</span>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowConnectionModal(false)}>
                    Отмена
                  </Button>
                  <Button variant="primary" className="flex-1" onClick={startConnectionTest}>
                    Начать тест
                  </Button>
                </div>
              </>
            ) : isTestingConnection ? (
              <>
                {/* Testing in progress */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border-3 border-blue-500 border-t-transparent animate-spin" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Тестирование...</h4>
                  <p className="text-sm text-slate-600">Проверяем подключение к {selectedConnection?.name}</p>
                </div>

                {/* Test Steps with progress */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Проверка доступности сервера</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                    <span className="text-sm text-slate-600">Проверка аутентификации</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                    <span className="text-sm text-slate-400">Тестовый запрос к API</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                    <span className="text-sm text-slate-400">Проверка скорости ответа</span>
                  </div>
                </div>
              </>
            ) : testConnectionResult === 'success' ? (
              <>
                {/* Success */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircleOutlined sx={{ fontSize: 32 }} className="text-green-600" />
                  </div>
                  <h4 className="text-lg font-bold text-green-600 mb-2">Подключение успешно!</h4>
                  <p className="text-sm text-slate-600">Все проверки пройдены</p>
                </div>

                {/* Results */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-green-50 rounded-lg text-center">
                    <p className="text-2xl font-bold text-green-600">45ms</p>
                    <p className="text-xs text-slate-600">Время ответа</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg text-center">
                    <p className="text-2xl font-bold text-green-600">v8.3</p>
                    <p className="text-xs text-slate-600">Версия API</p>
                  </div>
                </div>

                {/* Test Steps completed */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Проверка доступности сервера</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Проверка аутентификации</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Тестовый запрос к API</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Проверка скорости ответа</span>
                  </div>
                </div>

                {/* Button */}
                <Button variant="primary" className="w-full" onClick={() => setShowConnectionModal(false)}>
                  Закрыть
                </Button>
              </>
            ) : (
              <>
                {/* Error */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                    <WarningAmberOutlined sx={{ fontSize: 32 }} className="text-red-600" />
                  </div>
                  <h4 className="text-lg font-bold text-red-600 mb-2">Ошибка подключения</h4>
                  <p className="text-sm text-slate-600">Не удалось установить соединение</p>
                </div>

                {/* Error details */}
                <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <p className="text-sm font-semibold text-red-800 mb-1">Connection timeout</p>
                  <p className="text-xs text-red-600">Сервер не отвечает в течение 30 секунд. Проверьте URL и доступность сервера.</p>
                </div>

                {/* Test Steps with error */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircleOutlined sx={{ fontSize: 18 }} className="text-green-600" />
                    <span className="text-sm text-slate-600">Проверка доступности сервера</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <WarningAmberOutlined sx={{ fontSize: 18 }} className="text-red-600" />
                    <span className="text-sm text-red-600">Проверка аутентификации — ошибка</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                    <span className="text-sm text-slate-400">Тестовый запрос к API</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                    <span className="text-sm text-slate-400">Проверка скорости ответа</span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowConnectionModal(false)}>
                    Закрыть
                  </Button>
                  <Button variant="primary" className="flex-1" onClick={startConnectionTest}>
                    Повторить тест
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}
    </Layout>
  );
};
