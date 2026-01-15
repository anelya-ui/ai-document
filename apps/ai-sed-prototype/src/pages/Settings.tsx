import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useBlocker } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import SecurityOutlined from '@mui/icons-material/SecurityOutlined';
import CloudUploadOutlined from '@mui/icons-material/CloudUploadOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import ChevronRightOutlined from '@mui/icons-material/ChevronRightOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import SaveOutlined from '@mui/icons-material/SaveOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import DragIndicatorOutlined from '@mui/icons-material/DragIndicatorOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import KeyboardArrowUpOutlined from '@mui/icons-material/KeyboardArrowUpOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';

// Template type
interface DocumentTemplate {
  id: number;
  name: string;
  description: string;
  category: string;
  lastUpdated: string;
  fields: string[];
  isActive: boolean;
}

// Document Type interface
interface DocumentType {
  id: number;
  name: string;
  description: string;
  categoriesCount: number;
  categories: { id: number; name: string; isActive: boolean }[];
  isActive: boolean;
}

// Approval Route interface
interface ApprovalRoute {
  id: number;
  name: string;
  description: string;
  steps: { id: number; role: string; user?: string; action: string; deadline: number }[];
  isActive: boolean;
}

// Toggle Switch Component
const Toggle: React.FC<{
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}> = ({ enabled, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!enabled)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
      enabled ? 'bg-blue-600' : 'bg-slate-300'
    }`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
        enabled ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

// Simple Setting Toggle Row
const SettingRow: React.FC<{
  title: string;
  description: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}> = ({ title, description, enabled, onChange }) => (
  <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
    <div className="flex-1 pr-4">
      <h4 className="text-sm font-medium text-slate-900">{title}</h4>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
    <Toggle enabled={enabled} onChange={onChange} />
  </div>
);

// Select Field Component
const SelectField: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div>
    <label className="block text-xs font-medium text-slate-500 uppercase mb-1">{label}</label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer text-sm"
      >
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <KeyboardArrowDownOutlined
        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        sx={{ fontSize: 18 }}
      />
    </div>
  </div>
);

// List Item with Arrow
const ListItem: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick?: () => void;
}> = ({ icon, title, subtitle, onClick }) => (
  <div
    onClick={onClick}
    className="h-full flex items-center justify-between py-2.5 px-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
  >
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-medium text-slate-900">{title}</h4>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </div>
    <ChevronRightOutlined className="text-slate-400 flex-shrink-0" sx={{ fontSize: 18 }} />
  </div>
);

// Read-only field component
const ReadOnlyField: React.FC<{
  label: string;
  value: string;
}> = ({ label, value }) => (
  <div>
    <label className="block text-xs font-medium text-slate-500 uppercase mb-1">{label}</label>
    <p className="text-sm text-slate-900 font-medium">{value}</p>
  </div>
);

// Modal Component
const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onSave: () => void;
}> = ({ isOpen, onClose, title, children, onSave }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[60vh]">
          {children}
        </div>
        <div className="flex items-center justify-end space-x-3 px-5 py-4 border-t border-slate-200 bg-slate-50">
          <Button variant="outline" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="primary" onClick={onSave}>
            <SaveOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
            Сохранить
          </Button>
        </div>
      </div>
    </div>
  );
};

// Initial values for change detection
const initialGeneralSettings = {
  orgName: 'ОсОО «Партнер Нефть»',
  language: 'Русский',
  timezone: 'Asia/Bishkek (UTC+6)',
  dateFormat: 'ДД.ММ.ГГГГ',
  timeFormat: '24-часовой',
};

const initialNotifications = {
  newDocuments: true,
  statusChange: true,
  expiringDeadlines: true,
  pushEnabled: true,
  telegramEnabled: false,
};

const initialSecurity = {
  minPasswordLength: true,
  complexPasswords: true,
  passwordExpiry: true,
  twoFactorAll: true,
  twoFactorAdmin: true,
};

const initialNumberFormats = {
  incoming: 'BX-{YEAR}-{NUMBER}',
  outgoing: 'ИСХ-{YEAR}-{NUMBER}',
  internal: 'ВН-{DEPT}-{NUMBER}',
};

export const Settings: React.FC = () => {
  // Saved state (for comparison)
  const [savedGeneralSettings, setSavedGeneralSettings] = useState(initialGeneralSettings);
  const [savedNotifications, setSavedNotifications] = useState(initialNotifications);
  const [savedSecurity, setSavedSecurity] = useState(initialSecurity);
  const [savedNumberFormats, setSavedNumberFormats] = useState(initialNumberFormats);

  // General settings state
  const [generalSettings, setGeneralSettings] = useState(initialGeneralSettings);

  // Modal state
  const [isGeneralModalOpen, setIsGeneralModalOpen] = useState(false);
  const [tempGeneralSettings, setTempGeneralSettings] = useState(generalSettings);

  // Document templates
  const [templates, setTemplates] = useState<DocumentTemplate[]>([
    {
      id: 1,
      name: 'Приказ о приеме на работу',
      description: 'Шаблон приказа для оформления новых сотрудников',
      category: 'Кадровые документы',
      lastUpdated: '15.12.2025',
      fields: ['ФИО сотрудника', 'Должность', 'Отдел', 'Дата приема', 'Оклад', 'Испытательный срок'],
      isActive: true,
    },
    {
      id: 2,
      name: 'Служебная записка',
      description: 'Внутренний документ для коммуникации между отделами',
      category: 'Внутренние документы',
      lastUpdated: '10.12.2025',
      fields: ['От кого', 'Кому', 'Тема', 'Содержание', 'Дата'],
      isActive: true,
    },
    {
      id: 3,
      name: 'Договор поставки',
      description: 'Типовой договор для оформления поставок товаров',
      category: 'Договоры',
      lastUpdated: '05.12.2025',
      fields: ['Контрагент', 'ИНН', 'Предмет договора', 'Сумма', 'Срок действия', 'Условия оплаты'],
      isActive: true,
    },
  ]);

  // Template modal state
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [tempTemplate, setTempTemplate] = useState<DocumentTemplate | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  // Add new template modal state
  const [isAddTemplateModalOpen, setIsAddTemplateModalOpen] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: '',
    description: '',
    format: '',
    tags: '',
  });

  const handleOpenTemplateModal = (template: DocumentTemplate) => {
    setSelectedTemplate(template);
    setTempTemplate({ ...template });
    setIsTemplateModalOpen(true);
  };

  const handleSaveTemplate = () => {
    if (tempTemplate) {
      setTemplates(prev => prev.map(t => t.id === tempTemplate.id ? tempTemplate : t));
    }
    setIsTemplateModalOpen(false);
  };

  const handleDeleteTemplate = () => {
    if (tempTemplate) {
      setTemplates(prev => prev.filter(t => t.id !== tempTemplate.id));
      setIsTemplateModalOpen(false);
    }
  };

  const handleOpenPreview = () => {
    setIsPreviewModalOpen(true);
  };

  const handleOpenAddTemplateModal = () => {
    setNewTemplate({
      name: '',
      category: '',
      description: '',
      format: '',
      tags: '',
    });
    setIsAddTemplateModalOpen(true);
  };

  const handleCreateTemplate = () => {
    if (!newTemplate.name || !newTemplate.category || !newTemplate.format) {
      return;
    }

    const newId = Math.max(...templates.map(t => t.id), 0) + 1;
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;

    const createdTemplate: DocumentTemplate = {
      id: newId,
      name: newTemplate.name,
      description: newTemplate.description,
      category: newTemplate.category,
      lastUpdated: formattedDate,
      fields: newTemplate.tags ? newTemplate.tags.split(',').map(t => t.trim()) : [],
      isActive: true,
    };

    setTemplates(prev => [...prev, createdTemplate]);
    setIsAddTemplateModalOpen(false);
  };

  // Document types
  const [documentTypes, setDocumentTypes] = useState<DocumentType[]>([
    {
      id: 1,
      name: 'Входящие документы',
      description: 'Документы, поступающие в организацию от внешних источников',
      categoriesCount: 12,
      categories: [
        { id: 1, name: 'Письма', isActive: true },
        { id: 2, name: 'Запросы', isActive: true },
        { id: 3, name: 'Уведомления', isActive: true },
        { id: 4, name: 'Претензии', isActive: true },
        { id: 5, name: 'Коммерческие предложения', isActive: true },
        { id: 6, name: 'Счета на оплату', isActive: true },
        { id: 7, name: 'Акты сверки', isActive: true },
        { id: 8, name: 'Договоры от контрагентов', isActive: true },
        { id: 9, name: 'Накладные', isActive: true },
        { id: 10, name: 'Акты выполненных работ', isActive: true },
        { id: 11, name: 'Официальные письма госорганов', isActive: true },
        { id: 12, name: 'Прочие входящие', isActive: false },
      ],
      isActive: true,
    },
    {
      id: 2,
      name: 'Исходящие документы',
      description: 'Документы, направляемые из организации внешним получателям',
      categoriesCount: 8,
      categories: [
        { id: 1, name: 'Исходящие письма', isActive: true },
        { id: 2, name: 'Ответы на запросы', isActive: true },
        { id: 3, name: 'Коммерческие предложения', isActive: true },
        { id: 4, name: 'Счета клиентам', isActive: true },
        { id: 5, name: 'Договоры для контрагентов', isActive: true },
        { id: 6, name: 'Акты выполненных работ', isActive: true },
        { id: 7, name: 'Официальные ответы', isActive: true },
        { id: 8, name: 'Прочие исходящие', isActive: false },
      ],
      isActive: true,
    },
    {
      id: 3,
      name: 'Внутренние документы',
      description: 'Документы для внутреннего использования в организации',
      categoriesCount: 15,
      categories: [
        { id: 1, name: 'Приказы', isActive: true },
        { id: 2, name: 'Распоряжения', isActive: true },
        { id: 3, name: 'Служебные записки', isActive: true },
        { id: 4, name: 'Протоколы совещаний', isActive: true },
        { id: 5, name: 'Заявления сотрудников', isActive: true },
        { id: 6, name: 'Докладные записки', isActive: true },
        { id: 7, name: 'Инструкции', isActive: true },
        { id: 8, name: 'Положения', isActive: true },
        { id: 9, name: 'Регламенты', isActive: true },
        { id: 10, name: 'Отчеты', isActive: true },
        { id: 11, name: 'Справки', isActive: true },
        { id: 12, name: 'Акты внутренние', isActive: true },
        { id: 13, name: 'Графики', isActive: true },
        { id: 14, name: 'Планы', isActive: true },
        { id: 15, name: 'Прочие внутренние', isActive: false },
      ],
      isActive: true,
    },
  ]);

  // Document type modal state
  const [isDocTypeModalOpen, setIsDocTypeModalOpen] = useState(false);
  const [selectedDocType, setSelectedDocType] = useState<DocumentType | null>(null);
  const [tempDocType, setTempDocType] = useState<DocumentType | null>(null);

  // Add new document type modal state
  const [isAddDocTypeModalOpen, setIsAddDocTypeModalOpen] = useState(false);
  const [newDocType, setNewDocType] = useState({
    name: '',
    category: '',
    description: '',
    code: '',
    storagePeriod: '',
    requiresApproval: true,
    requiresSignature: false,
    autoNumbering: true,
    versionControl: true,
  });

  const handleOpenDocTypeModal = (docType: DocumentType) => {
    setSelectedDocType(docType);
    setTempDocType({ ...docType, categories: [...docType.categories.map(c => ({ ...c }))] });
    setIsDocTypeModalOpen(true);
  };

  const handleSaveDocType = () => {
    if (tempDocType) {
      setDocumentTypes(prev => prev.map(t => t.id === tempDocType.id ? { ...tempDocType, categoriesCount: tempDocType.categories.length } : t));
    }
    setIsDocTypeModalOpen(false);
  };

  const handleOpenAddDocTypeModal = () => {
    setNewDocType({
      name: '',
      category: '',
      description: '',
      code: '',
      storagePeriod: '',
      requiresApproval: true,
      requiresSignature: false,
      autoNumbering: true,
      versionControl: true,
    });
    setIsAddDocTypeModalOpen(true);
  };

  const handleCreateDocType = () => {
    if (!newDocType.name || !newDocType.category || !newDocType.storagePeriod) {
      return;
    }

    const newId = Math.max(...documentTypes.map(t => t.id), 0) + 1;
    const newType: DocumentType = {
      id: newId,
      name: newDocType.name,
      description: newDocType.description,
      categoriesCount: 0,
      categories: [],
      isActive: true,
    };

    setDocumentTypes(prev => [...prev, newType]);
    setIsAddDocTypeModalOpen(false);
  };

  const handleDeleteDocType = () => {
    if (tempDocType) {
      setDocumentTypes(prev => prev.filter(t => t.id !== tempDocType.id));
      setIsDocTypeModalOpen(false);
    }
  };

  // Approval routes
  const [approvalRoutes, setApprovalRoutes] = useState<ApprovalRoute[]>([
    {
      id: 1,
      name: 'Стандартное согласование',
      description: 'Базовый маршрут для большинства документов',
      steps: [
        { id: 1, role: 'Руководитель отдела', action: 'Согласование', deadline: 2 },
        { id: 2, role: 'Юрист', action: 'Проверка', deadline: 1 },
        { id: 3, role: 'Финансовый директор', action: 'Утверждение', deadline: 2 },
      ],
      isActive: true,
    },
    {
      id: 2,
      name: 'Быстрое согласование',
      description: 'Ускоренный маршрут для срочных документов',
      steps: [
        { id: 1, role: 'Руководитель отдела', action: 'Согласование', deadline: 1 },
        { id: 2, role: 'Директор', action: 'Утверждение', deadline: 1 },
      ],
      isActive: true,
    },
    {
      id: 3,
      name: 'Договорное согласование',
      description: 'Расширенный маршрут для договоров',
      steps: [
        { id: 1, role: 'Юрист', action: 'Правовая экспертиза', deadline: 3 },
        { id: 2, role: 'Бухгалтерия', action: 'Финансовая проверка', deadline: 2 },
        { id: 3, role: 'Директор', action: 'Утверждение', deadline: 2 },
      ],
      isActive: true,
    },
  ]);

  // Approval route modal state
  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<ApprovalRoute | null>(null);
  const [tempRoute, setTempRoute] = useState<ApprovalRoute | null>(null);

  const handleOpenRouteModal = (route: ApprovalRoute) => {
    setSelectedRoute(route);
    setTempRoute({ ...route, steps: [...route.steps.map(s => ({ ...s }))] });
    setIsRouteModalOpen(true);
  };

  const handleSaveRoute = () => {
    if (tempRoute) {
      setApprovalRoutes(prev => prev.map(r => r.id === tempRoute.id ? tempRoute : r));
    }
    setIsRouteModalOpen(false);
  };

  const handleDeleteRoute = () => {
    if (tempRoute) {
      setApprovalRoutes(prev => prev.filter(r => r.id !== tempRoute.id));
      setIsRouteModalOpen(false);
    }
  };

  // Add new route modal state
  const [isAddRouteModalOpen, setIsAddRouteModalOpen] = useState(false);
  const [newRoute, setNewRoute] = useState({
    name: '',
    description: '',
    documentType: '',
    steps: [{ role: '', approver: '', days: 3 }] as { role: string; approver: string; days: number }[],
  });

  const handleOpenAddRouteModal = () => {
    setNewRoute({
      name: '',
      description: '',
      documentType: '',
      steps: [{ role: 'Согласующий', approver: '', days: 3 }],
    });
    setIsAddRouteModalOpen(true);
  };

  const handleCreateRoute = () => {
    if (!newRoute.name || !newRoute.documentType || newRoute.steps.length === 0) {
      return;
    }

    const newId = Math.max(...approvalRoutes.map(r => r.id), 0) + 1;
    const createdRoute: ApprovalRoute = {
      id: newId,
      name: newRoute.name,
      description: newRoute.description,
      stepsCount: newRoute.steps.length,
      steps: newRoute.steps.map((step, index) => ({
        id: index + 1,
        name: `${step.role}`,
        role: step.approver || 'Выберите пользователя',
        days: step.days,
      })),
      isActive: true,
    };

    setApprovalRoutes(prev => [...prev, createdRoute]);
    setIsAddRouteModalOpen(false);
  };

  const handleAddNewRouteStep = () => {
    const stepNumber = newRoute.steps.length + 1;
    const role = stepNumber === 3 ? 'Утверждающий' : 'Согласующий';
    setNewRoute(prev => ({
      ...prev,
      steps: [...prev.steps, { role, approver: '', days: 3 }],
    }));
  };

  const handleRemoveNewRouteStep = (index: number) => {
    setNewRoute(prev => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index),
    }));
  };

  const handleMoveNewRouteStep = (index: number, direction: 'up' | 'down') => {
    const newSteps = [...newRoute.steps];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= newSteps.length) return;
    [newSteps[index], newSteps[newIndex]] = [newSteps[newIndex], newSteps[index]];
    setNewRoute(prev => ({ ...prev, steps: newSteps }));
  };

  // Drag and drop state for route steps
  const [draggedStepIndex, setDraggedStepIndex] = useState<number | null>(null);
  const [dragOverStepIndex, setDragOverStepIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedStepIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedStepIndex !== null && draggedStepIndex !== index) {
      setDragOverStepIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverStepIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedStepIndex === null || !tempRoute) return;

    const newSteps = [...tempRoute.steps];
    const [draggedStep] = newSteps.splice(draggedStepIndex, 1);
    newSteps.splice(dropIndex, 0, draggedStep);

    setTempRoute({ ...tempRoute, steps: newSteps });
    setDraggedStepIndex(null);
    setDragOverStepIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedStepIndex(null);
    setDragOverStepIndex(null);
  };

  // Document numbering formats
  const [numberFormats, setNumberFormats] = useState(initialNumberFormats);

  const [notifications, setNotifications] = useState(initialNotifications);

  const [security, setSecurity] = useState(initialSecurity);

  // Check if there are unsaved changes
  const hasUnsavedChanges = useMemo(() => {
    const generalChanged = JSON.stringify(generalSettings) !== JSON.stringify(savedGeneralSettings);
    const notificationsChanged = JSON.stringify(notifications) !== JSON.stringify(savedNotifications);
    const securityChanged = JSON.stringify(security) !== JSON.stringify(savedSecurity);
    const numberFormatsChanged = JSON.stringify(numberFormats) !== JSON.stringify(savedNumberFormats);

    return generalChanged || notificationsChanged || securityChanged || numberFormatsChanged;
  }, [generalSettings, notifications, security, numberFormats, savedGeneralSettings, savedNotifications, savedSecurity, savedNumberFormats]);

  // Block navigation when there are unsaved changes
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasUnsavedChanges && currentLocation.pathname !== nextLocation.pathname
  );

  // Handle save all settings
  const handleSaveAllSettings = useCallback(() => {
    // Save current state as "saved" state
    setSavedGeneralSettings(generalSettings);
    setSavedNotifications(notifications);
    setSavedSecurity(security);
    setSavedNumberFormats(numberFormats);

    if (blocker.state === 'blocked') {
      blocker.proceed();
    }
  }, [blocker, generalSettings, notifications, security, numberFormats]);

  // Handle discard changes
  const handleDiscardChanges = useCallback(() => {
    setGeneralSettings(savedGeneralSettings);
    setNotifications(savedNotifications);
    setSecurity(savedSecurity);
    setNumberFormats(savedNumberFormats);
    if (blocker.state === 'blocked') {
      blocker.proceed();
    }
  }, [blocker, savedGeneralSettings, savedNotifications, savedSecurity, savedNumberFormats]);

  const handleOpenGeneralModal = () => {
    setTempGeneralSettings(generalSettings);
    setIsGeneralModalOpen(true);
  };

  const handleSaveGeneralSettings = () => {
    setGeneralSettings(tempGeneralSettings);
    setIsGeneralModalOpen(false);
  };

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSecurityChange = (key: keyof typeof security) => {
    setSecurity(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Layout hideHeader>
      {/* Custom Header */}
      <div className="bg-white border-b border-slate-200 -mx-8 -mt-8 px-8 py-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-slate-900">Настройки системы</h1>
              {hasUnsavedChanges && (
                <span className="px-2 py-1 text-xs font-medium text-amber-700 bg-amber-100 rounded-full">
                  Есть изменения
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500">
              Управление параметрами и конфигурацией системы AI-СЭД
            </p>
          </div>
          <Button
            variant="primary"
            onClick={handleSaveAllSettings}
            disabled={!hasUnsavedChanges}
            className={!hasUnsavedChanges ? 'opacity-50 cursor-not-allowed' : ''}
          >
            <SaveOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Сохранить
          </Button>
        </div>
      </div>

      {/* Top Row - 3 columns */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* General Settings */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <LanguageOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h2 className="text-base font-bold text-slate-900">Общие настройки</h2>
            </div>
            <button
              onClick={handleOpenGeneralModal}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              title="Редактировать"
            >
              <EditOutlined sx={{ fontSize: 18 }} className="text-slate-400" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Logo and Org Name */}
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                ПН
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{generalSettings.orgName}</p>
                <p className="text-xs text-slate-500">Логотип компании</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ReadOnlyField label="Язык интерфейса" value={generalSettings.language} />
              <ReadOnlyField label="Часовой пояс" value={generalSettings.timezone} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ReadOnlyField label="Формат даты" value={generalSettings.dateFormat} />
              <ReadOnlyField label="Формат времени" value={generalSettings.timeFormat} />
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-5">
          <div className="flex items-center space-x-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <NotificationsOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
            </div>
            <h2 className="text-base font-bold text-slate-900">Уведомления</h2>
          </div>

          <div>
            <SettingRow
              title="Новые документы"
              description="При поступлении на согласование"
              enabled={notifications.newDocuments}
              onChange={() => handleNotificationChange('newDocuments')}
            />
            <SettingRow
              title="Изменение статуса"
              description="При изменении статуса документа"
              enabled={notifications.statusChange}
              onChange={() => handleNotificationChange('statusChange')}
            />
            <SettingRow
              title="Истекающие сроки"
              description="За 2 дня до истечения срока"
              enabled={notifications.expiringDeadlines}
              onChange={() => handleNotificationChange('expiringDeadlines')}
            />
            <SettingRow
              title="Push-уведомления"
              description="В браузере и приложении"
              enabled={notifications.pushEnabled}
              onChange={() => handleNotificationChange('pushEnabled')}
            />
            <SettingRow
              title="Telegram-бот"
              description="@партнер_нефть_сэд_bot"
              enabled={notifications.telegramEnabled}
              onChange={() => handleNotificationChange('telegramEnabled')}
            />
          </div>
        </Card>

        {/* Security */}
        <Card className="p-5">
          <div className="flex items-center space-x-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <SecurityOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
            </div>
            <h2 className="text-base font-bold text-slate-900">Безопасность</h2>
          </div>

          <div>
            <SettingRow
              title="Мин. длина пароля (8 симв.)"
              description="Требовать пароль не менее 8 символов"
              enabled={security.minPasswordLength}
              onChange={() => handleSecurityChange('minPasswordLength')}
            />
            <SettingRow
              title="Сложные пароли"
              description="Буквы, цифры и спецсимволы"
              enabled={security.complexPasswords}
              onChange={() => handleSecurityChange('complexPasswords')}
            />
            <SettingRow
              title="Срок действия (90 дней)"
              description="Смена пароля каждые 3 месяца"
              enabled={security.passwordExpiry}
              onChange={() => handleSecurityChange('passwordExpiry')}
            />
            <SettingRow
              title="2FA для всех"
              description="Через SMS или приложение"
              enabled={security.twoFactorAll}
              onChange={() => handleSecurityChange('twoFactorAll')}
            />
            <SettingRow
              title="2FA для админов"
              description="Обязательная для администраторов"
              enabled={security.twoFactorAdmin}
              onChange={() => handleSecurityChange('twoFactorAdmin')}
            />
          </div>
        </Card>
      </div>

      {/* Document Settings - Full Width */}
      <Card className="p-5">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
          </div>
          <h2 className="text-base font-bold text-slate-900">Настройки документооборота</h2>
        </div>

        <div className="grid grid-cols-4 gap-6 items-stretch">
          {/* Document Templates */}
          <div className="flex flex-col">
            <label className="block text-xs font-medium text-slate-500 uppercase mb-3">
              Шаблоны документов
            </label>
            <div className="flex-1 flex flex-col gap-2">
              {templates.map((template) => (
                <div key={template.id} className="flex-1">
                  <ListItem
                    icon={<DescriptionOutlined className="text-slate-400" sx={{ fontSize: 16 }} />}
                    title={template.name}
                    subtitle={`Обновлен: ${template.lastUpdated}`}
                    onClick={() => handleOpenTemplateModal(template)}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleOpenAddTemplateModal}
              className="w-full py-2.5 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center mt-2"
            >
              <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
              Добавить шаблон
            </button>
          </div>

          {/* Document Types */}
          <div className="flex flex-col">
            <label className="block text-xs font-medium text-slate-500 uppercase mb-3">
              Типы документов
            </label>
            <div className="flex-1 flex flex-col gap-2">
              {documentTypes.map((docType) => (
                <div key={docType.id} className="flex-1">
                  <ListItem
                    icon={<DescriptionOutlined className="text-slate-400" sx={{ fontSize: 16 }} />}
                    title={docType.name}
                    subtitle={`${docType.categoriesCount} категорий`}
                    onClick={() => handleOpenDocTypeModal(docType)}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleOpenAddDocTypeModal}
              className="w-full py-2.5 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center mt-2"
            >
              <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
              Добавить тип документа
            </button>
          </div>

          {/* Auto Numbering */}
          <div className="flex flex-col">
            <label className="block text-xs font-medium text-slate-500 uppercase mb-3">
              Автоматическая нумерация
            </label>
            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  value={numberFormats.incoming}
                  onChange={(e) => setNumberFormats(prev => ({ ...prev, incoming: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-mono"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Переменные: {'{YEAR}'}, {'{MONTH}'}, {'{NUMBER}'}, {'{DEPT}'}
                </p>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Формат исходящих</label>
                <input
                  type="text"
                  value={numberFormats.outgoing}
                  onChange={(e) => setNumberFormats(prev => ({ ...prev, outgoing: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Формат внутренних</label>
                <input
                  type="text"
                  value={numberFormats.internal}
                  onChange={(e) => setNumberFormats(prev => ({ ...prev, internal: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-mono"
                />
              </div>
            </div>
          </div>

          {/* Approval Routes */}
          <div className="flex flex-col">
            <label className="block text-xs font-medium text-slate-500 uppercase mb-3">
              Маршруты согласования
            </label>
            <div className="flex-1 flex flex-col gap-2">
              {approvalRoutes.map((route) => (
                <div key={route.id} className="flex-1">
                  <ListItem
                    icon={<AccountTreeOutlined className="text-slate-400" sx={{ fontSize: 16 }} />}
                    title={route.name}
                    subtitle={route.steps.map(s => s.role.split(' ')[0]).join(' → ')}
                    onClick={() => handleOpenRouteModal(route)}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleOpenAddRouteModal}
              className="w-full py-2.5 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center mt-2"
            >
              <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
              Создать маршрут
            </button>
          </div>
        </div>
      </Card>

      {/* General Settings Edit Modal */}
      <Modal
        isOpen={isGeneralModalOpen}
        onClose={() => setIsGeneralModalOpen(false)}
        title="Редактирование общих настроек"
        onSave={handleSaveGeneralSettings}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Название организации
            </label>
            <input
              type="text"
              value={tempGeneralSettings.orgName}
              onChange={(e) => setTempGeneralSettings(prev => ({ ...prev, orgName: e.target.value }))}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Логотип компании
            </label>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-5 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <CloudUploadOutlined className="text-slate-400 mx-auto mb-2" sx={{ fontSize: 32 }} />
              <p className="text-sm text-slate-600">Нажмите для загрузки логотипа</p>
              <p className="text-xs text-slate-400 mt-1">PNG, JPG до 2MB. Рекомендуемый размер: 200x200px</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Язык интерфейса"
              value={tempGeneralSettings.language}
              options={['Русский', 'Кыргызский', 'English']}
              onChange={(value) => setTempGeneralSettings(prev => ({ ...prev, language: value }))}
            />
            <SelectField
              label="Часовой пояс"
              value={tempGeneralSettings.timezone}
              options={['Asia/Bishkek (UTC+6)', 'Asia/Almaty (UTC+6)', 'Europe/Moscow (UTC+3)']}
              onChange={(value) => setTempGeneralSettings(prev => ({ ...prev, timezone: value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Формат даты"
              value={tempGeneralSettings.dateFormat}
              options={['ДД.ММ.ГГГГ', 'ММ/ДД/ГГГГ', 'ГГГГ-ММ-ДД']}
              onChange={(value) => setTempGeneralSettings(prev => ({ ...prev, dateFormat: value }))}
            />
            <SelectField
              label="Формат времени"
              value={tempGeneralSettings.timeFormat}
              options={['24-часовой', '12-часовой']}
              onChange={(value) => setTempGeneralSettings(prev => ({ ...prev, timeFormat: value }))}
            />
          </div>
        </div>
      </Modal>

      {/* Template Edit Modal */}
      {isTemplateModalOpen && tempTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsTemplateModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{tempTemplate.name}</h3>
                  <p className="text-xs text-slate-500">{tempTemplate.category}</p>
                </div>
              </div>
              <button
                onClick={() => setIsTemplateModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Basic Info */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Название шаблона
                  </label>
                  <input
                    type="text"
                    value={tempTemplate.name}
                    onChange={(e) => setTempTemplate({ ...tempTemplate, name: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Описание
                  </label>
                  <textarea
                    value={tempTemplate.description}
                    onChange={(e) => setTempTemplate({ ...tempTemplate, description: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Категория
                    </label>
                    <div className="relative">
                      <select
                        value={tempTemplate.category}
                        onChange={(e) => setTempTemplate({ ...tempTemplate, category: e.target.value })}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer text-sm"
                      >
                        <option value="Кадровые документы">Кадровые документы</option>
                        <option value="Внутренние документы">Внутренние документы</option>
                        <option value="Договоры">Договоры</option>
                        <option value="Финансовые документы">Финансовые документы</option>
                        <option value="Юридические документы">Юридические документы</option>
                      </select>
                      <KeyboardArrowDownOutlined
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        sx={{ fontSize: 18 }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-6">
                    <span className="text-sm text-slate-700">Активен</span>
                    <Toggle
                      enabled={tempTemplate.isActive}
                      onChange={(val) => setTempTemplate({ ...tempTemplate, isActive: val })}
                    />
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Поля шаблона
                </label>
                <div className="space-y-2">
                  {tempTemplate.fields.map((field, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={field}
                        onChange={(e) => {
                          const newFields = [...tempTemplate.fields];
                          newFields[index] = e.target.value;
                          setTempTemplate({ ...tempTemplate, fields: newFields });
                        }}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => {
                          const newFields = tempTemplate.fields.filter((_, i) => i !== index);
                          setTempTemplate({ ...tempTemplate, fields: newFields });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <DeleteOutlined sx={{ fontSize: 18 }} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setTempTemplate({ ...tempTemplate, fields: [...tempTemplate.fields, ''] })}
                    className="w-full py-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center border border-dashed border-slate-300 rounded-lg hover:border-blue-400 transition-colors"
                  >
                    <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
                    Добавить поле
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Последнее обновление: {tempTemplate.lastUpdated}</span>
                  <span>ID: {tempTemplate.id}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleOpenPreview}
                  className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors"
                  title="Предпросмотр"
                >
                  <VisibilityOutlined sx={{ fontSize: 18 }} />
                </button>
                <button
                  onClick={handleDeleteTemplate}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Удалить"
                >
                  <DeleteOutlined sx={{ fontSize: 18 }} />
                </button>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={() => setIsTemplateModalOpen(false)}>
                  Отмена
                </Button>
                <Button variant="primary" onClick={handleSaveTemplate}>
                  <SaveOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                  Сохранить
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Type Modal */}
      {isDocTypeModalOpen && tempDocType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsDocTypeModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{tempDocType.name}</h3>
                  <p className="text-xs text-slate-500">{tempDocType.categories.filter(c => c.isActive).length} активных категорий</p>
                </div>
              </div>
              <button
                onClick={() => setIsDocTypeModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Basic Info */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Название типа
                  </label>
                  <input
                    type="text"
                    value={tempDocType.name}
                    onChange={(e) => setTempDocType({ ...tempDocType, name: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Описание
                  </label>
                  <textarea
                    value={tempDocType.description}
                    onChange={(e) => setTempDocType({ ...tempDocType, description: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  />
                </div>

                <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-700">Тип документа активен</span>
                  <Toggle
                    enabled={tempDocType.isActive}
                    onChange={(val) => setTempDocType({ ...tempDocType, isActive: val })}
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-slate-700">
                    Категории ({tempDocType.categories.length})
                  </label>
                  <span className="text-xs text-slate-500">
                    {tempDocType.categories.filter(c => c.isActive).length} активных
                  </span>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {tempDocType.categories.map((category, index) => (
                    <div key={category.id} className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center space-x-3 flex-1">
                        <input
                          type="text"
                          value={category.name}
                          onChange={(e) => {
                            const newCategories = [...tempDocType.categories];
                            newCategories[index] = { ...newCategories[index], name: e.target.value };
                            setTempDocType({ ...tempDocType, categories: newCategories });
                          }}
                          className="flex-1 px-2 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                        />
                      </div>
                      <div className="flex items-center space-x-2 ml-3">
                        <Toggle
                          enabled={category.isActive}
                          onChange={(val) => {
                            const newCategories = [...tempDocType.categories];
                            newCategories[index] = { ...newCategories[index], isActive: val };
                            setTempDocType({ ...tempDocType, categories: newCategories });
                          }}
                        />
                        <button
                          onClick={() => {
                            const newCategories = tempDocType.categories.filter((_, i) => i !== index);
                            setTempDocType({ ...tempDocType, categories: newCategories });
                          }}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <DeleteOutlined sx={{ fontSize: 16 }} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const newId = Math.max(...tempDocType.categories.map(c => c.id), 0) + 1;
                    setTempDocType({
                      ...tempDocType,
                      categories: [...tempDocType.categories, { id: newId, name: '', isActive: true }]
                    });
                  }}
                  className="w-full py-2.5 mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center border border-dashed border-slate-300 rounded-lg hover:border-blue-400 transition-colors"
                >
                  <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
                  Добавить категорию
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button
                onClick={handleDeleteDocType}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Удалить тип"
              >
                <DeleteOutlined sx={{ fontSize: 18 }} />
              </button>
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={() => setIsDocTypeModalOpen(false)}>
                  Отмена
                </Button>
                <Button variant="primary" onClick={handleSaveDocType}>
                  <SaveOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                  Сохранить
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Preview Modal */}
      {isPreviewModalOpen && tempTemplate && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsPreviewModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center space-x-3">
                <VisibilityOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                <h3 className="text-base font-bold text-slate-900">Предпросмотр шаблона</h3>
              </div>
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Document Preview */}
            <div className="p-6 overflow-y-auto max-h-[70vh] bg-slate-100">
              {/* Document Paper */}
              <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
                {/* Document Header */}
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                      ПН
                    </div>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-1">ОсОО «Партнер Нефть»</h2>
                  <p className="text-xs text-slate-500">г. Бишкек, ул. Чуй 265</p>
                </div>

                {/* Document Title */}
                <div className="text-center mb-8">
                  <h1 className="text-xl font-bold text-slate-900 uppercase tracking-wide">
                    {tempTemplate.name}
                  </h1>
                  <p className="text-sm text-slate-500 mt-1">№ _________ от «___» __________ 2025 г.</p>
                </div>

                {/* Document Fields */}
                <div className="space-y-4 mb-8">
                  {tempTemplate.fields.map((field, index) => (
                    <div key={index} className="flex items-start">
                      <span className="text-sm font-medium text-slate-700 w-40 flex-shrink-0">{field}:</span>
                      <div className="flex-1 border-b border-slate-300 border-dashed pb-1 ml-2">
                        <span className="text-sm text-slate-400 italic">
                          {field === 'ФИО сотрудника' && 'Иванов Иван Иванович'}
                          {field === 'Должность' && 'Менеджер по продажам'}
                          {field === 'Отдел' && 'Коммерческий отдел'}
                          {field === 'Дата приема' && '15.01.2026'}
                          {field === 'Оклад' && '50 000 сом'}
                          {field === 'Испытательный срок' && '3 месяца'}
                          {field === 'От кого' && 'Петров П.П., начальник отдела'}
                          {field === 'Кому' && 'Директору Сидорову С.С.'}
                          {field === 'Тема' && 'О выделении дополнительных ресурсов'}
                          {field === 'Содержание' && 'Прошу рассмотреть возможность...'}
                          {field === 'Дата' && '15.01.2026'}
                          {field === 'Контрагент' && 'ОсОО "Газпромнефть Кыргызстан"'}
                          {field === 'ИНН' && '01234567890123'}
                          {field === 'Предмет договора' && 'Поставка нефтепродуктов'}
                          {field === 'Сумма' && '2 450 000 сом'}
                          {field === 'Срок действия' && '01.01.2026 - 31.12.2026'}
                          {field === 'Условия оплаты' && 'Предоплата 50%'}
                          {!['ФИО сотрудника', 'Должность', 'Отдел', 'Дата приема', 'Оклад', 'Испытательный срок', 'От кого', 'Кому', 'Тема', 'Содержание', 'Дата', 'Контрагент', 'ИНН', 'Предмет договора', 'Сумма', 'Срок действия', 'Условия оплаты'].includes(field) && '_____________________'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Signatures */}
                <div className="mt-12 pt-8 border-t border-slate-200">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-4">Руководитель:</p>
                      <div className="flex items-end space-x-4">
                        <div className="border-b border-slate-300 w-24"></div>
                        <span className="text-xs text-slate-500">(подпись)</span>
                        <div className="border-b border-slate-300 flex-1"></div>
                        <span className="text-xs text-slate-500">(ФИО)</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-4">Исполнитель:</p>
                      <div className="flex items-end space-x-4">
                        <div className="border-b border-slate-300 w-24"></div>
                        <span className="text-xs text-slate-500">(подпись)</span>
                        <div className="border-b border-slate-300 flex-1"></div>
                        <span className="text-xs text-slate-500">(ФИО)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center">
                  <p className="text-xs text-slate-400">М.П.</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-white">
              <div className="text-xs text-slate-500">
                Категория: {tempTemplate.category}
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={() => setIsPreviewModalOpen(false)}>
                  Закрыть
                </Button>
                <Button variant="primary">
                  <CloudUploadOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                  Экспорт в PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Approval Route Modal */}
      {isRouteModalOpen && tempRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsRouteModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <AccountTreeOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{tempRoute.name}</h3>
                  <p className="text-xs text-slate-500">{tempRoute.steps.length} этапов согласования</p>
                </div>
              </div>
              <button
                onClick={() => setIsRouteModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Basic Info */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Название маршрута
                  </label>
                  <input
                    type="text"
                    value={tempRoute.name}
                    onChange={(e) => setTempRoute({ ...tempRoute, name: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Описание
                  </label>
                  <textarea
                    value={tempRoute.description}
                    onChange={(e) => setTempRoute({ ...tempRoute, description: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  />
                </div>

                <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-700">Маршрут активен</span>
                  <Toggle
                    enabled={tempRoute.isActive}
                    onChange={(val) => setTempRoute({ ...tempRoute, isActive: val })}
                  />
                </div>
              </div>

              {/* Steps */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-slate-700">
                    Этапы согласования ({tempRoute.steps.length})
                  </label>
                  <span className="text-xs text-slate-400">Перетащите для изменения порядка</span>
                </div>
                <div className="space-y-3">
                  {tempRoute.steps.map((step, index) => (
                    <div
                      key={step.id}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`p-3 bg-slate-50 rounded-lg border-2 transition-all ${
                        draggedStepIndex === index
                          ? 'opacity-50 border-blue-300 bg-blue-50'
                          : dragOverStepIndex === index
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <DragIndicatorOutlined
                            className="text-slate-400 cursor-grab active:cursor-grabbing hover:text-blue-500 transition-colors"
                            sx={{ fontSize: 18 }}
                          />
                          <span className="text-sm font-medium text-slate-600">Этап {index + 1}</span>
                        </div>
                        <button
                          onClick={() => {
                            const newSteps = tempRoute.steps.filter((_, i) => i !== index);
                            setTempRoute({ ...tempRoute, steps: newSteps });
                          }}
                          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                        >
                          <DeleteOutlined sx={{ fontSize: 16 }} />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-slate-500 mb-1">Роль</label>
                          <div className="relative">
                            <select
                              value={step.role}
                              onChange={(e) => {
                                const newSteps = [...tempRoute.steps];
                                newSteps[index] = { ...newSteps[index], role: e.target.value };
                                setTempRoute({ ...tempRoute, steps: newSteps });
                              }}
                              className="w-full px-2 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white appearance-none cursor-pointer"
                            >
                              <option value="Руководитель отдела">Руководитель отдела</option>
                              <option value="Юрист">Юрист</option>
                              <option value="Бухгалтерия">Бухгалтерия</option>
                              <option value="Финансовый директор">Финансовый директор</option>
                              <option value="Директор">Директор</option>
                              <option value="HR">HR</option>
                            </select>
                            <KeyboardArrowDownOutlined
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              sx={{ fontSize: 16 }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-slate-500 mb-1">Действие</label>
                          <div className="relative">
                            <select
                              value={step.action}
                              onChange={(e) => {
                                const newSteps = [...tempRoute.steps];
                                newSteps[index] = { ...newSteps[index], action: e.target.value };
                                setTempRoute({ ...tempRoute, steps: newSteps });
                              }}
                              className="w-full px-2 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white appearance-none cursor-pointer"
                            >
                              <option value="Согласование">Согласование</option>
                              <option value="Утверждение">Утверждение</option>
                              <option value="Проверка">Проверка</option>
                              <option value="Правовая экспертиза">Правовая экспертиза</option>
                              <option value="Финансовая проверка">Финансовая проверка</option>
                              <option value="Ознакомление">Ознакомление</option>
                            </select>
                            <KeyboardArrowDownOutlined
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              sx={{ fontSize: 16 }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-slate-500 mb-1">Срок (дней)</label>
                          <input
                            type="number"
                            min="1"
                            max="30"
                            value={step.deadline}
                            onChange={(e) => {
                              const newSteps = [...tempRoute.steps];
                              newSteps[index] = { ...newSteps[index], deadline: parseInt(e.target.value) || 1 };
                              setTempRoute({ ...tempRoute, steps: newSteps });
                            }}
                            className="w-full px-2 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                          />
                        </div>
                      </div>
                      {index < tempRoute.steps.length - 1 && (
                        <div className="flex justify-center mt-3">
                          <ArrowForwardOutlined className="text-slate-300 rotate-90" sx={{ fontSize: 20 }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const newId = Math.max(...tempRoute.steps.map(s => s.id), 0) + 1;
                    setTempRoute({
                      ...tempRoute,
                      steps: [...tempRoute.steps, { id: newId, role: 'Руководитель отдела', action: 'Согласование', deadline: 2 }]
                    });
                  }}
                  className="w-full py-2.5 mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center border border-dashed border-slate-300 rounded-lg hover:border-blue-400 transition-colors"
                >
                  <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
                  Добавить этап
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button
                onClick={handleDeleteRoute}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Удалить маршрут"
              >
                <DeleteOutlined sx={{ fontSize: 18 }} />
              </button>
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={() => setIsRouteModalOpen(false)}>
                  Отмена
                </Button>
                <Button variant="primary" onClick={handleSaveRoute}>
                  <SaveOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                  Сохранить
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Document Type Modal */}
      {isAddDocTypeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsAddDocTypeModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Добавить тип документа</h3>
              </div>
              <button
                onClick={() => setIsAddDocTypeModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-5">
              {/* Document Type Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Название типа документа <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newDocType.name}
                  onChange={(e) => setNewDocType(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Например: Внутренние документы"
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm placeholder:text-slate-400"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Категория <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newDocType.category}
                    onChange={(e) => setNewDocType(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none bg-white cursor-pointer"
                  >
                    <option value="">Выберите категорию</option>
                    <option value="Входящие">Входящие</option>
                    <option value="Исходящие">Исходящие</option>
                    <option value="Внутренние">Внутренние</option>
                    <option value="Договорные">Договорные</option>
                    <option value="Кадровые">Кадровые</option>
                    <option value="Финансовые">Финансовые</option>
                  </select>
                  <KeyboardArrowDownOutlined
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    sx={{ fontSize: 20 }}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Описание
                </label>
                <textarea
                  value={newDocType.description}
                  onChange={(e) => setNewDocType(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Краткое описание типа документа"
                  rows={2}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm placeholder:text-slate-400 resize-none"
                />
              </div>

              {/* Code and Storage Period */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Код типа документа
                  </label>
                  <input
                    type="text"
                    value={newDocType.code}
                    onChange={(e) => setNewDocType(prev => ({ ...prev, code: e.target.value }))}
                    placeholder="Например: ВН-001"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm placeholder:text-slate-400"
                  />
                  <p className="text-xs text-slate-500 mt-1">Уникальный код для идентификации</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Срок хранения (лет) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={newDocType.storagePeriod}
                      onChange={(e) => setNewDocType(prev => ({ ...prev, storagePeriod: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none bg-white cursor-pointer"
                    >
                      <option value="">Выберите срок</option>
                      <option value="1">1 год</option>
                      <option value="3">3 года</option>
                      <option value="5">5 лет</option>
                      <option value="10">10 лет</option>
                      <option value="75">75 лет</option>
                      <option value="permanent">Постоянно</option>
                    </select>
                    <KeyboardArrowDownOutlined
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      sx={{ fontSize: 20 }}
                    />
                  </div>
                </div>
              </div>

              {/* Additional Settings */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <SettingsOutlined className="text-slate-500" sx={{ fontSize: 18 }} />
                  <label className="text-sm font-medium text-slate-700">
                    Дополнительные настройки
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDocType.requiresApproval}
                      onChange={(e) => setNewDocType(prev => ({ ...prev, requiresApproval: e.target.checked }))}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">Требует согласования</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDocType.requiresSignature}
                      onChange={(e) => setNewDocType(prev => ({ ...prev, requiresSignature: e.target.checked }))}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">Требует электронную подпись</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDocType.autoNumbering}
                      onChange={(e) => setNewDocType(prev => ({ ...prev, autoNumbering: e.target.checked }))}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">Автоматическая нумерация</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newDocType.versionControl}
                      onChange={(e) => setNewDocType(prev => ({ ...prev, versionControl: e.target.checked }))}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">Контроль версий</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <Button variant="outline" onClick={() => setIsAddDocTypeModalOpen(false)}>
                Отмена
              </Button>
              <Button variant="primary" onClick={handleCreateDocType}>
                Создать тип документа
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Template Modal */}
      {isAddTemplateModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsAddTemplateModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                <h3 className="text-base font-bold text-slate-900">Добавить шаблон документа</h3>
              </div>
              <button
                onClick={() => setIsAddTemplateModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Template Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Название шаблона <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Например: Приказ о приеме на работу"
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Категория документа <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newTemplate.category}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Выберите категорию</option>
                    <option value="Кадровые документы">Кадровые документы</option>
                    <option value="Внутренние документы">Внутренние документы</option>
                    <option value="Договоры">Договоры</option>
                    <option value="Финансовые документы">Финансовые документы</option>
                    <option value="Юридические документы">Юридические документы</option>
                  </select>
                  <KeyboardArrowDownOutlined
                    sx={{ fontSize: 20 }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Описание
                </label>
                <textarea
                  placeholder="Краткое описание шаблона и его назначения"
                  value={newTemplate.description}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Format */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Формат шаблона <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newTemplate.format}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, format: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Выберите формат</option>
                    <option value="DOCX">DOCX</option>
                    <option value="PDF">PDF</option>
                    <option value="XLSX">XLSX</option>
                  </select>
                  <KeyboardArrowDownOutlined
                    sx={{ fontSize: 20 }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Загрузить файл шаблона <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <CloudUploadOutlined sx={{ fontSize: 32 }} className="text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600 mb-1">Нажмите или перетащите файл</p>
                  <p className="text-xs text-slate-400">DOCX, PDF, XLSX до 10MB</p>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Теги
                </label>
                <input
                  type="text"
                  placeholder="Добавьте теги через запятую"
                  value={newTemplate.tags}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, tags: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-slate-400 mt-1.5">Например: кадры, персонал, трудоустройство</p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <Button variant="outline" onClick={() => setIsAddTemplateModalOpen(false)}>
                Отмена
              </Button>
              <Button variant="primary" onClick={handleCreateTemplate}>
                Добавить шаблон
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Approval Route Modal */}
      {isAddRouteModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsAddRouteModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <AccountTreeOutlined className="text-blue-600" sx={{ fontSize: 20 }} />
                <h3 className="text-base font-bold text-slate-900">Создать маршрут согласования</h3>
              </div>
              <button
                onClick={() => setIsAddRouteModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} className="text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Route Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Название маршрута <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Например: Согласование финансовых документов"
                  value={newRoute.name}
                  onChange={(e) => setNewRoute(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Описание
                </label>
                <textarea
                  placeholder="Краткое описание маршрута согласования"
                  value={newRoute.description}
                  onChange={(e) => setNewRoute(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Document Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Применяется к типам документов <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={newRoute.documentType}
                    onChange={(e) => setNewRoute(prev => ({ ...prev, documentType: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Выберите тип документа</option>
                    <option value="Договоры">Договоры</option>
                    <option value="Счета">Счета</option>
                    <option value="Акты">Акты</option>
                    <option value="Приказы">Приказы</option>
                    <option value="Служебные записки">Служебные записки</option>
                    <option value="Финансовые документы">Финансовые документы</option>
                  </select>
                  <KeyboardArrowDownOutlined
                    sx={{ fontSize: 20 }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Approval Steps */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <AccountTreeOutlined className="text-slate-500" sx={{ fontSize: 18 }} />
                  <label className="text-sm font-medium text-slate-700">
                    Этапы согласования
                  </label>
                </div>
                <div className="space-y-3">
                  {newRoute.steps.map((step, index) => (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-lg p-4 bg-slate-50"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                            {index + 1}
                          </div>
                          <span className="text-sm font-medium text-slate-700">Этап {index + 1}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => handleMoveNewRouteStep(index, 'up')}
                            disabled={index === 0}
                            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <KeyboardArrowUpOutlined sx={{ fontSize: 18 }} />
                          </button>
                          <button
                            onClick={() => handleMoveNewRouteStep(index, 'down')}
                            disabled={index === newRoute.steps.length - 1}
                            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <KeyboardArrowDownOutlined sx={{ fontSize: 18 }} />
                          </button>
                          <button
                            onClick={() => handleRemoveNewRouteStep(index)}
                            disabled={newRoute.steps.length <= 1}
                            className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <DeleteOutlined sx={{ fontSize: 18 }} />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-2">
                          <label className="block text-xs text-slate-500 mb-1">
                            {index === newRoute.steps.length - 1 && index >= 2 ? 'Утверждающий' : 'Согласующий'} <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <select
                              value={step.approver}
                              onChange={(e) => {
                                const newSteps = [...newRoute.steps];
                                newSteps[index].approver = e.target.value;
                                setNewRoute(prev => ({ ...prev, steps: newSteps }));
                              }}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="">Выберите пользователя</option>
                              <option value="Иванов И.И. - Руководитель отдела">Иванов И.И. - Руководитель отдела</option>
                              <option value="Петрова М.С. - Главный бухгалтер">Петрова М.С. - Главный бухгалтер</option>
                              <option value="Сидоров А.В. - Генеральный директор">Сидоров А.В. - Генеральный директор</option>
                              <option value="Козлов П.Н. - Финансовый директор">Козлов П.Н. - Финансовый директор</option>
                              <option value="Смирнова Е.А. - Юрист">Смирнова Е.А. - Юрист</option>
                              <option value="Волков Д.М. - Начальник отдела закупок">Волков Д.М. - Начальник отдела закупок</option>
                            </select>
                            <KeyboardArrowDownOutlined
                              sx={{ fontSize: 18 }}
                              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-slate-500 mb-1">Срок (дней)</label>
                          <input
                            type="number"
                            min="1"
                            value={step.days}
                            onChange={(e) => {
                              const newSteps = [...newRoute.steps];
                              newSteps[index].days = parseInt(e.target.value) || 1;
                              setNewRoute(prev => ({ ...prev, steps: newSteps }));
                            }}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={handleAddNewRouteStep}
                    className="w-full py-2.5 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center border border-dashed border-slate-300 rounded-lg hover:border-blue-400 transition-colors"
                  >
                    <AddOutlined sx={{ fontSize: 18 }} className="mr-1" />
                    Добавить этап
                  </button>
                </div>
              </div>

              {/* Info message */}
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <InfoOutlined className="text-blue-500 mt-0.5" sx={{ fontSize: 18 }} />
                <p className="text-xs text-blue-700">
                  Документ будет последовательно проходить через каждый этап согласования. Каждый участник получит уведомление когда документ поступит на его этап.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <Button variant="outline" onClick={() => setIsAddRouteModalOpen(false)}>
                Отмена
              </Button>
              <Button variant="primary" onClick={handleCreateRoute}>
                Создать маршрут
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Unsaved Changes Modal */}
      {blocker.state === 'blocked' && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
            {/* Header */}
            <div className="flex items-center space-x-3 px-6 py-5 border-b border-slate-200">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <WarningAmberOutlined className="text-amber-600" sx={{ fontSize: 24 }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Несохраненные изменения</h3>
                <p className="text-sm text-slate-500">У вас есть несохраненные изменения</p>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <p className="text-sm text-slate-600">
                Вы уверены, что хотите покинуть страницу? Все несохраненные изменения будут потеряны.
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
              <Button variant="outline" onClick={() => blocker.reset()}>
                Остаться
              </Button>
              <Button
                variant="outline"
                onClick={handleDiscardChanges}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Не сохранять
              </Button>
              <Button variant="primary" onClick={handleSaveAllSettings}>
                <SaveOutlined sx={{ fontSize: 16 }} className="mr-1.5" />
                Сохранить
              </Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
