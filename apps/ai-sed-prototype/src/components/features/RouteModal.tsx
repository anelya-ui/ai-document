import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { Input } from '../ui/Input';
import { Toast } from '../ui/Toast';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import DeleteOutlineOutlined from '@mui/icons-material/DeleteOutlineOutlined';
import SaveOutlined from '@mui/icons-material/SaveOutlined';
import DragIndicatorOutlined from '@mui/icons-material/DragIndicatorOutlined';

interface RouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (routeData: { templateName: string; stages: any[]; totalDays: number }) => void;
}

const templates = [
  { id: 'standard', name: 'Стандартный', stages: 5, description: 'Используется чаще всего', selected: true },
  { id: 'urgent', name: 'Срочный', stages: 2, description: 'Быстрое согласование', selected: false },
  { id: 'sign', name: 'Только подпись', stages: 1, description: 'Только генеральный директор', selected: false },
  { id: 'empty', name: 'Пустой маршрут', stages: 0, description: 'Создать с нуля', selected: false },
];

// Template presets
const templateRoutes: Record<string, any[]> = {
  standard: [
    {
      id: 1,
      role: 'Финансовый директор',
      person: 'Петрова А.С.',
      days: 2,
      action: 'Согласование',
      required: true,
      delegate: false,
      notify: false,
    },
    {
      id: 2,
      role: 'Юридический отдел',
      person: 'Сидоров П.К.',
      days: 1,
      action: 'Согласование',
      required: true,
      delegate: true,
      notify: false,
    },
    {
      id: 3,
      role: 'Коммерческий директор',
      person: 'Иванов И.И.',
      days: 1,
      action: 'Согласование',
      required: true,
      delegate: false,
      notify: true,
    },
    {
      id: 4,
      role: 'Генеральный директор',
      person: 'Козлова Е.В.',
      days: 4,
      action: 'Утверждение',
      required: true,
      delegate: false,
      notify: true,
    },
  ],
  urgent: [
    {
      id: 1,
      role: 'Коммерческий директор',
      person: 'Иванов И.И.',
      days: 1,
      action: 'Согласование',
      required: true,
      delegate: false,
      notify: true,
    },
    {
      id: 2,
      role: 'Генеральный директор',
      person: 'Козлова Е.В.',
      days: 1,
      action: 'Утверждение',
      required: true,
      delegate: false,
      notify: true,
    },
  ],
  sign: [
    {
      id: 1,
      role: 'Генеральный директор',
      person: 'Козлова Е.В.',
      days: 1,
      action: 'Подпись',
      required: true,
      delegate: false,
      notify: true,
    },
  ],
  empty: [],
};

export const RouteModal: React.FC<RouteModalProps> = ({
  isOpen,
  onClose,
  onApply,
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [routeStages, setRouteStages] = useState(templateRoutes.standard);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [showSaveTemplateForm, setShowSaveTemplateForm] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [customTemplates, setCustomTemplates] = useState<Array<{
    id: string;
    name: string;
    stages: number;
    description: string;
    selected: boolean;
    routes: any[];
  }>>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<{ id: string; name: string } | null>(null);

  const totalDays = routeStages.reduce((sum, stage) => sum + stage.days, 0);

  // Combine default templates with custom templates
  const allTemplates = [...templates, ...customTemplates];

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId);

    // Check if it's a default template
    if (templateRoutes[templateId]) {
      setRouteStages(templateRoutes[templateId]);
    } else {
      // Check if it's a custom template
      const customTemplate = customTemplates.find(t => t.id === templateId);
      if (customTemplate) {
        setRouteStages(customTemplate.routes);
      }
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newStages = [...routeStages];
    const [draggedStage] = newStages.splice(draggedIndex, 1);
    newStages.splice(dropIndex, 0, draggedStage);

    // Update stage IDs to match new positions
    const updatedStages = newStages.map((stage, index) => ({
      ...stage,
      id: index + 1,
    }));

    setRouteStages(updatedStages);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleAddStage = () => {
    const newStage = {
      id: routeStages.length + 1,
      role: 'Выберите роль',
      person: 'Выберите ответственного',
      days: 1,
      action: 'Согласование',
      required: true,
      delegate: false,
      notify: false,
    };
    setRouteStages([...routeStages, newStage]);
  };

  const handleCopyStage = (index: number) => {
    const stageToCopy = routeStages[index];
    const newStage = {
      ...stageToCopy,
      id: routeStages.length + 1,
    };
    setRouteStages([...routeStages, newStage]);
  };

  const handleStageFieldChange = (index: number, field: string, value: any) => {
    const updatedStages = routeStages.map((stage, i) => {
      if (i === index) {
        return { ...stage, [field]: value };
      }
      return stage;
    });
    setRouteStages(updatedStages);
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      setToastType('error');
      setToastMessage('Введите название шаблона');
      setShowToast(true);
      return;
    }

    // Create new custom template
    const newTemplate = {
      id: `custom-${Date.now()}`,
      name: templateName,
      stages: routeStages.length,
      description: templateDescription || 'Пользовательский шаблон',
      selected: false,
      routes: [...routeStages],
    };

    // Add to custom templates list
    setCustomTemplates([...customTemplates, newTemplate]);

    // Select the new template
    setSelectedTemplate(newTemplate.id);

    // Reset form
    setTemplateName('');
    setTemplateDescription('');
    setShowSaveTemplateForm(false);

    // Show success message
    setToastType('success');
    setToastMessage(`Шаблон "${newTemplate.name}" успешно сохранён!`);
    setShowToast(true);
  };

  const handleDeleteTemplate = (templateId: string, templateName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTemplateToDelete({ id: templateId, name: templateName });
    setShowDeleteConfirm(true);
  };

  const confirmDeleteTemplate = () => {
    if (!templateToDelete) return;

    // Remove template from custom templates
    setCustomTemplates(customTemplates.filter(t => t.id !== templateToDelete.id));

    // If deleted template was selected, switch to standard
    if (selectedTemplate === templateToDelete.id) {
      setSelectedTemplate('standard');
      setRouteStages(templateRoutes.standard);
    }

    // Show success message
    setToastType('success');
    setToastMessage(`Шаблон "${templateToDelete.name}" удалён`);
    setShowToast(true);

    // Close modal
    setShowDeleteConfirm(false);
    setTemplateToDelete(null);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="6xl">
      {/* Modal Content with Padding */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Изменить маршрут согласования</h2>
            <p className="text-sm text-slate-600 mt-1">Выберите этапы и согласующих для маршрута</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <CloseOutlined sx={{ fontSize: 24 }} />
          </button>
        </div>

        {/* Three Columns Layout */}
        <div className="flex gap-6">
          {/* Left Column - Templates */}
          <div className="w-64 flex-shrink-0">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
              <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
              Шаблоны
            </h3>
            <div className="space-y-2">
              {allTemplates.map((template) => (
                <div key={template.id} className="relative">
                  <button
                    onClick={() => handleTemplateChange(template.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedTemplate === template.id
                        ? 'bg-blue-50 border-2 border-blue-500'
                        : 'bg-white border-2 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className={`text-sm font-semibold mb-1 ${
                      selectedTemplate === template.id ? 'text-blue-900' : 'text-slate-900'
                    }`}>
                      {template.name}
                    </p>
                    <p className="text-xs text-slate-600 mb-1">
                      {template.stages > 0 ? `${template.stages} ${template.stages === 1 ? 'этап' : 'этапа'}` : 'Создать с нуля'}
                    </p>
                    <p className="text-xs text-slate-500">{template.description}</p>
                  </button>

                  {/* Delete button for custom templates only */}
                  {template.id.startsWith('custom-') && (
                    <button
                      onClick={(e) => handleDeleteTemplate(template.id, template.name, e)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-600 transition-colors p-1 rounded hover:bg-red-50"
                      title="Удалить шаблон"
                    >
                      <DeleteOutlineOutlined sx={{ fontSize: 16 }} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4"
              onClick={() => setShowSaveTemplateForm(true)}
            >
              <SaveOutlined sx={{ fontSize: 16 }} className="mr-2" />
              Сохранить как шаблон
            </Button>
          </div>

          {/* Center Column - Route Editor */}
          <div className="flex-1 max-h-[600px] overflow-y-auto pr-2">
            <div className="mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Маршрут: {allTemplates.find(t => t.id === selectedTemplate)?.name || 'Стандартный'}
              </h3>
              <p className="text-sm text-slate-600">
                {routeStages.length > 0
                  ? `${routeStages.length} ${routeStages.length === 1 ? 'этап' : routeStages.length < 5 ? 'этапа' : 'этапов'} согласования`
                  : 'Добавьте этапы согласования'
                }
              </p>
            </div>

            {routeStages.length === 0 ? (
              <div className="bg-slate-50 rounded-lg p-8 text-center">
                <p className="text-slate-600 mb-4">Маршрут пуст. Добавьте этапы согласования.</p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleAddStage}
                >
                  + Добавить первый этап
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {routeStages.map((stage, index) => (
                <div
                  key={`stage-${index}`}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`bg-slate-50 rounded-lg p-4 cursor-move transition-all ${
                    draggedIndex === index ? 'opacity-50 scale-95' : 'hover:shadow-md'
                  }`}
                >
                  {/* Stage Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600">
                        <DragIndicatorOutlined sx={{ fontSize: 20 }} />
                      </div>
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-semibold text-white">{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase">ЭТАП {index + 1}</p>
                        <p className="text-sm font-semibold text-slate-900">{stage.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyStage(index);
                        }}
                        title="Копировать этап"
                      >
                        <ContentCopyOutlined sx={{ fontSize: 18 }} />
                      </button>
                      <button
                        className={`transition-colors ${
                          routeStages.length === 1
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-slate-400 hover:text-red-600'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (routeStages.length > 1) {
                            const newStages = routeStages.filter((_, i) => i !== index);
                            const updatedStages = newStages.map((s, i) => ({ ...s, id: i + 1 }));
                            setRouteStages(updatedStages);
                          }
                        }}
                        title={routeStages.length === 1 ? 'Нельзя удалить последний этап' : 'Удалить этап'}
                        disabled={routeStages.length === 1}
                      >
                        <DeleteOutlineOutlined sx={{ fontSize: 18 }} />
                      </button>
                    </div>
                  </div>

                  {/* Stage Fields */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <Select
                      label="Роль / Отдел"
                      value={stage.role}
                      onChange={(e) => handleStageFieldChange(index, 'role', e.target.value)}
                    >
                      <option value="Финансовый директор">Финансовый директор</option>
                      <option value="Юридический отдел">Юридический отдел</option>
                      <option value="Коммерческий директор">Коммерческий директор</option>
                      <option value="Генеральный директор">Генеральный директор</option>
                      <option value="Главный бухгалтер">Главный бухгалтер</option>
                      <option value="Отдел закупок">Отдел закупок</option>
                    </Select>

                    <Select
                      label="Ответственный"
                      value={stage.person}
                      onChange={(e) => handleStageFieldChange(index, 'person', e.target.value)}
                    >
                      <option value="Петрова А.С.">Петрова А.С.</option>
                      <option value="Сидоров П.К.">Сидоров П.К.</option>
                      <option value="Иванов И.И.">Иванов И.И.</option>
                      <option value="Козлова Е.В.">Козлова Е.В.</option>
                      <option value="Смирнова О.П.">Смирнова О.П.</option>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-2">
                        Срок (дней)
                      </label>
                      <Input
                        type="number"
                        value={stage.days}
                        onChange={(e) => handleStageFieldChange(index, 'days', parseInt(e.target.value) || 1)}
                      />
                    </div>

                    <Select
                      label="Тип действия"
                      value={stage.action}
                      onChange={(e) => handleStageFieldChange(index, 'action', e.target.value)}
                    >
                      <option value="Согласование">Согласование</option>
                      <option value="Утверждение">Утверждение</option>
                      <option value="Ознакомление">Ознакомление</option>
                      <option value="Подпись">Подпись</option>
                    </Select>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={stage.required}
                        onChange={(e) => handleStageFieldChange(index, 'required', e.target.checked)}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-700">Обязательный этап</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={stage.delegate}
                        onChange={(e) => handleStageFieldChange(index, 'delegate', e.target.checked)}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-700">Может делегировать</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={stage.notify}
                        onChange={(e) => handleStageFieldChange(index, 'notify', e.target.checked)}
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-slate-700">Уведомлять при достижении</span>
                    </label>
                  </div>
                  </div>
                ))}
              </div>
            )}

            {routeStages.length > 0 && selectedTemplate !== 'urgent' && selectedTemplate !== 'sign' && (
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-4"
                onClick={handleAddStage}
              >
                + Добавить этап
              </Button>
            )}
          </div>

          {/* Right Column - Preview */}
          <div className="w-80 flex-shrink-0 flex flex-col max-h-[600px]">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center flex-shrink-0">
              <span className="w-2 h-2 bg-slate-900 rounded-full mr-2"></span>
              Предпросмотр маршрута
            </h3>

            <div className="space-y-4 overflow-y-auto pr-2 flex-1">
              {routeStages.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-500 text-sm">Маршрут пуст</p>
                </div>
              ) : (
                routeStages.map((stage, index) => (
                <div key={`preview-${index}`} className="pb-4 border-b border-slate-200 last:border-b-0">
                  <div className="flex items-start space-x-3 mb-2">
                    <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-white">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{stage.role}</p>
                      <p className="text-xs text-slate-600 mb-2">{stage.person}</p>
                      <p className="text-xs text-slate-600 mb-2">
                        Срок: {stage.days} {stage.days === 1 ? 'день' : stage.days < 5 ? 'дня' : 'дней'} • {stage.action}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {stage.required && (
                          <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-xs rounded">
                            Обязательный
                          </span>
                        )}
                        {stage.notify && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                            Уведомление
                          </span>
                        )}
                        {stage.delegate && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                            Может делегировать
                          </span>
                        )}
                        {stage.action === 'Утверждение' && (
                          <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded">
                            Финальный
                          </span>
                        )}
                      </div>
                    </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary - fixed at bottom */}
            <div className="mt-4 p-4 bg-slate-100 rounded-lg flex-shrink-0">
              <p className="text-xs text-slate-600 uppercase mb-2">ИТОГОВЫЕ СРОКИ</p>
              <p className="text-sm font-semibold text-slate-900 mb-1">
                Общий срок: <span className="text-blue-600">{totalDays} {totalDays === 1 ? 'день' : totalDays < 5 ? 'дня' : 'дней'}</span>
              </p>
              <p className="text-sm text-slate-600">
                Этапов: <span className="font-semibold">{routeStages.length}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200">
        <p className="text-sm text-slate-600">
          {routeStages.length} {routeStages.length === 1 ? 'этап' : 'этапа'} • Общий срок: {totalDays} {totalDays === 1 ? 'день' : totalDays < 5 ? 'дня' : 'дней'}
        </p>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={onClose}>
            Отменить
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              const templateName = allTemplates.find(t => t.id === selectedTemplate)?.name || 'Стандартный';
              onApply({
                templateName,
                stages: routeStages,
                totalDays,
              });
            }}
          >
            Применить маршрут
          </Button>
        </div>
      </div>

      {/* Save Template Form Overlay */}
      {showSaveTemplateForm && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50 rounded-xl">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-900">Сохранить как шаблон</h3>
              <button
                onClick={() => {
                  setShowSaveTemplateForm(false);
                  setTemplateName('');
                  setTemplateDescription('');
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <CloseOutlined sx={{ fontSize: 20 }} />
              </button>
            </div>

            <p className="text-sm text-slate-600 mb-4">
              Текущий маршрут будет сохранён как новый шаблон
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Название шаблона *
                </label>
                <Input
                  type="text"
                  placeholder="Например: Договоры с Газпром"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Описание (опционально)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Краткое описание когда использовать этот маршрут"
                  value={templateDescription}
                  onChange={(e) => setTemplateDescription(e.target.value)}
                />
              </div>

              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-600 mb-1">Параметры маршрута:</p>
                <p className="text-sm text-slate-900">
                  • Этапов: <span className="font-semibold">{routeStages.length}</span>
                </p>
                <p className="text-sm text-slate-900">
                  • Общий срок: <span className="font-semibold">{totalDays} {totalDays === 1 ? 'день' : totalDays < 5 ? 'дня' : 'дней'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowSaveTemplateForm(false);
                  setTemplateName('');
                  setTemplateDescription('');
                }}
              >
                Отменить
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleSaveTemplate}
              >
                Сохранить шаблон
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && templateToDelete && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50 rounded-xl">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-start space-x-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <DeleteOutlineOutlined sx={{ fontSize: 24 }} className="text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Удалить шаблон?</h3>
                <p className="text-sm text-slate-600">
                  Вы уверены, что хотите удалить шаблон <span className="font-semibold">"{templateToDelete.name}"</span>?
                  Это действие нельзя отменить.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setTemplateToDelete(null);
                }}
              >
                Отменить
              </Button>
              <Button
                variant="primary"
                className="flex-1 bg-red-600 hover:bg-red-700"
                onClick={confirmDeleteTemplate}
              >
                Удалить
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}
    </Modal>
  );
};
