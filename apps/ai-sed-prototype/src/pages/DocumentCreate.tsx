import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import AttachMoneyOutlined from '@mui/icons-material/AttachMoneyOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import CloudUploadOutlined from '@mui/icons-material/CloudUploadOutlined';
import InsertDriveFileOutlined from '@mui/icons-material/InsertDriveFileOutlined';
import { DatePicker } from '../components/ui/DatePicker';
import { Toast } from '../components/ui/Toast';

// Options for dropdowns
const documentTypes = [
  'Договор',
  'Счёт',
  'Накладная',
  'Акт',
  'Письмо',
  'Приказ',
  'Заявление',
  'Спецификация',
];

const counterparties = [
  'ОсОО "Газпромнефть Кыргызстан"',
  'ОсОО "Лукойл Кыргызстан"',
  'ОсОО "ТНК"',
  'ОсОО "Роснефть"',
  'ОсОО "Транснефть"',
  'ОсОО "КазМунайГаз"',
  'ОсОО "Татнефть"',
  'ОсОО "Сургутнефтегаз"',
];

const currencies = ['сом', 'USD', 'EUR', 'RUB'];

const assignees = [
  { name: 'Иванов Иван Иванович', initials: 'ИИ' },
  { name: 'Петрова Анна Сергеевна', initials: 'ПА' },
  { name: 'Сидоров Пётр Константинович', initials: 'СП' },
  { name: 'Козлова Елена Викторовна', initials: 'КЕ' },
  { name: 'Эшимов Данияр Алмазович', initials: 'ЭД' },
];

export const DocumentCreate: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    type: documentTypes[0],
    number: '',
    title: '',
    counterparty: counterparties[0],
    amount: '',
    currency: currencies[0],
    date: new Date().toISOString().split('T')[0],
    description: '',
    assignee: assignees[0].name,
    terms: '',
    validFrom: '',
    validTo: '',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleSave = (asDraft: boolean = false) => {
    if (!formData.title || !formData.number) {
      setToast({ message: 'Пожалуйста, заполните обязательные поля: Номер и Название документа', type: 'warning' });
      return;
    }

    // In a real app, this would save to backend
    console.log('Saving document:', { ...formData, status: asDraft ? 'Черновик' : 'На согласовании' });

    navigate('/documents', { state: { from: 'create', message: 'Документ успешно создан' } });
  };

  const handleCancel = () => {
    navigate('/documents');
  };

  return (
    <Layout hideHeader>
      {/* Custom Header */}
      <div className="bg-white border-b border-slate-200 -mx-8 -mt-8 px-8 py-4 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/documents')}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <ArrowBackOutlined sx={{ fontSize: 20 }} className="text-slate-700" />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">Новый документ</h1>
              </div>
              <p className="text-sm text-slate-500">
                Документы &gt; Создание нового документа
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="p-6">
          {/* Document Type Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <DescriptionOutlined sx={{ fontSize: 40 }} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              {formData.title || 'Новый документ'}
            </h2>
            <p className="text-sm text-slate-600">{formData.type}</p>
          </div>

          {/* Basic Information Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Основная информация</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Тип документа"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                {documentTypes.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </Select>
              <Input
                label="Номер документа"
                name="number"
                value={formData.number}
                onChange={handleChange}
                placeholder="№2024-XXX"
              />
              <div className="col-span-2">
                <Input
                  label="Название документа"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Введите название документа"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-slate-500 mb-1.5 block">Описание</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Краткое описание документа..."
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-white placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Counterparty Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                <BusinessOutlined className="text-green-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Контрагент</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Select
                  label="Контрагент"
                  name="counterparty"
                  value={formData.counterparty}
                  onChange={handleChange}
                >
                  {counterparties.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          {/* Financial Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <AttachMoneyOutlined className="text-amber-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Финансовая информация</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Сумма"
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0"
              />
              <Select
                label="Валюта"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
              >
                {currencies.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </Select>
              <Input
                label="Условия оплаты"
                name="terms"
                value={formData.terms}
                onChange={handleChange}
                placeholder="Например: Предоплата 50%"
              />
            </div>
          </div>

          {/* Dates Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                <CalendarTodayOutlined className="text-purple-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Сроки</h3>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <DatePicker
                label="Дата документа"
                value={formData.date}
                onChange={(date) => setFormData(prev => ({ ...prev, date }))}
                placeholder="Выберите дату"
              />
              <DatePicker
                label="Действует с"
                value={formData.validFrom}
                onChange={(date) => setFormData(prev => ({ ...prev, validFrom: date }))}
                placeholder="Выберите дату"
              />
              <DatePicker
                label="Действует до"
                value={formData.validTo}
                onChange={(date) => setFormData(prev => ({ ...prev, validTo: date }))}
                placeholder="Выберите дату"
              />
            </div>
          </div>

          {/* Assignee Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center">
                <PersonOutlined className="text-cyan-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Ответственный</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Ответственный"
                name="assignee"
                value={formData.assignee}
                onChange={handleChange}
              >
                {assignees.map(a => (
                  <option key={a.name} value={a.name}>{a.name}</option>
                ))}
              </Select>
            </div>
          </div>

          {/* File Upload Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <CloudUploadOutlined className="text-slate-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Файл документа</h3>
            </div>

            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              {uploadedFile ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <InsertDriveFileOutlined className="text-blue-600" sx={{ fontSize: 24 }} />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-slate-900">{uploadedFile.name}</p>
                    <p className="text-sm text-slate-500">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => setUploadedFile(null)}
                    className="ml-4 text-red-500 hover:text-red-700"
                  >
                    Удалить
                  </button>
                </div>
              ) : (
                <>
                  <CloudUploadOutlined sx={{ fontSize: 48 }} className="text-slate-400 mb-3" />
                  <p className="text-slate-600 mb-2">
                    Перетащите файл сюда или{' '}
                    <label className="text-blue-600 hover:text-blue-700 cursor-pointer">
                      выберите файл
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.xls,.xlsx"
                      />
                    </label>
                  </p>
                  <p className="text-sm text-slate-500">PDF, DOC, DOCX, XLS, XLSX до 25MB</p>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-200">
            <Button variant="outline" onClick={handleCancel}>
              Отмена
            </Button>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={() => handleSave(true)}>
                Сохранить как черновик
              </Button>
              <Button variant="primary" onClick={() => handleSave(false)}>
                Создать и отправить на согласование
              </Button>
            </div>
          </div>
        </Card>
      </div>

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
