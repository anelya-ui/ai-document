import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DatePicker } from '../components/ui/DatePicker';
import { AddressSearch } from '../components/ui/AddressSearch';
import { PhoneInput } from '../components/ui/PhoneInput';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import PersonAddOutlined from '@mui/icons-material/PersonAddOutlined';
import { useUsers } from '../context/UsersContext';
import { Toast } from '../components/ui/Toast';

// Options for dropdowns
const positionOptions = [
  'Финансовый директор',
  'Главный бухгалтер',
  'Менеджер по продажам',
  'Юрист',
  'HR-специалист',
  'Системный администратор',
  'Руководитель отдела',
  'Специалист',
  'Аналитик',
  'Ассистент',
];

const departmentOptions = [
  'Финансовый отдел',
  'Бухгалтерия',
  'Отдел продаж',
  'Юридический отдел',
  'HR отдел',
  'IT отдел',
  'Отдел закупок',
  'Логистика',
  'Маркетинг',
  'Администрация',
];

const roleOptions = [
  'Администратор',
  'Менеджер',
  'Пользователь',
  'Наблюдатель',
  'Согласующий',
  'Инициатор',
];

const supervisorOptions = [
  'Не указан',
  'Эшимов Данияр Алмазович',
  'Петров Сергей Иванович',
  'Сидорова Анна Петровна',
  'Козлов Михаил Дмитриевич',
  'Иванова Елена Викторовна',
];

export const UserCreate: React.FC = () => {
  const navigate = useNavigate();
  const { addUser } = useUsers();

  // Form state - empty for new user
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    middleName: '',
    birthDate: '',
    email: '',
    phoneCode: '+996',
    phoneNumber: '',
    additionalPhoneCode: '+996',
    additionalPhoneNumber: '',
    telegram: '',
    position: positionOptions[7], // Специалист by default
    department: departmentOptions[0],
    role: roleOptions[2], // Пользователь by default
    supervisor: 'Не указан',
    startDate: new Date().toISOString().split('T')[0],
    employeeId: '',
    about: '',
    address: '',
    passportNumber: '',
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.lastName || !formData.firstName || !formData.email || !formData.phoneNumber) {
      setToast({ message: 'Пожалуйста, заполните обязательные поля: Фамилия, Имя, Email и Телефон', type: 'warning' });
      return;
    }

    // Combine phone code and number
    const phone = `${formData.phoneCode} ${formData.phoneNumber}`.trim();
    const additionalPhone = formData.additionalPhoneNumber
      ? `${formData.additionalPhoneCode} ${formData.additionalPhoneNumber}`.trim()
      : '';

    // Add new user
    const newUserId = addUser({
      firstName: formData.firstName,
      lastName: formData.lastName,
      middleName: formData.middleName,
      birthDate: formData.birthDate,
      email: formData.email,
      phone: phone,
      additionalPhone: additionalPhone,
      telegram: formData.telegram,
      position: formData.position,
      department: formData.department,
      role: formData.role,
      supervisor: formData.supervisor,
      startDate: formData.startDate,
      employeeId: formData.employeeId,
      about: formData.about,
      address: formData.address,
      passportNumber: formData.passportNumber,
    });

    navigate(`/users/${newUserId}`, { state: { from: 'users', fromLabel: 'Пользователи', fromPath: '/users' } });
  };

  const handleCancel = () => {
    navigate('/users');
  };

  // Get initials for preview
  const getInitials = () => {
    const first = formData.firstName.charAt(0).toUpperCase();
    const last = formData.lastName.charAt(0).toUpperCase();
    return `${last}${first}` || '??';
  };

  // Custom Select Component
  const SelectField = ({
    label,
    name,
    value,
    options,
    required = false
  }: {
    label: string;
    name: string;
    value: string;
    options: string[];
    required?: boolean;
  }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
        >
          {options.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <KeyboardArrowDownOutlined
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          sx={{ fontSize: 20 }}
        />
      </div>
    </div>
  );

  return (
    <Layout hideHeader>
      {/* Custom Header */}
      <div className="bg-white border-b border-slate-200 -mx-8 -mt-8 px-8 py-4 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/users')}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <ArrowBackOutlined sx={{ fontSize: 20 }} className="text-slate-700" />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">Новый пользователь</h1>
              </div>
              <p className="text-sm text-slate-500">
                Все пользователи &gt; Добавление нового пользователя
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="p-6">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-2xl bg-emerald-500 flex items-center justify-center text-white font-bold text-3xl mb-3">
              {getInitials()}
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              {formData.lastName || formData.firstName
                ? `${formData.lastName} ${formData.firstName} ${formData.middleName}`.trim()
                : 'Новый пользователь'}
            </h2>
            <p className="text-sm text-slate-600 mb-2">{formData.position}</p>
            <div className="flex items-center space-x-2">
              <PersonAddOutlined className="text-blue-500" sx={{ fontSize: 18 }} />
              <span className="text-sm text-blue-600">Создание профиля</span>
            </div>
          </div>

          {/* Basic Information Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <PersonOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Основная информация</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Фамилия <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Введите фамилию"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Имя <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Введите имя"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Отчество
                </label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  placeholder="Введите отчество"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
              </div>
              <DatePicker
                label="Дата рождения"
                value={formData.birthDate}
                onChange={(date) => setFormData(prev => ({ ...prev, birthDate: date }))}
                placeholder="Выберите дату"
              />
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <EmailOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Контактная информация</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@company.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
                <p className="text-xs text-slate-500 mt-1">Используется для входа в систему</p>
              </div>

              <PhoneInput
                label="Телефон"
                codeValue={formData.phoneCode}
                numberValue={formData.phoneNumber}
                onCodeChange={(code) => setFormData(prev => ({ ...prev, phoneCode: code }))}
                onNumberChange={(number) => setFormData(prev => ({ ...prev, phoneNumber: number }))}
                required
              />

              <PhoneInput
                label="Дополнительный телефон"
                codeValue={formData.additionalPhoneCode}
                numberValue={formData.additionalPhoneNumber}
                onCodeChange={(code) => setFormData(prev => ({ ...prev, additionalPhoneCode: code }))}
                onNumberChange={(number) => setFormData(prev => ({ ...prev, additionalPhoneNumber: number }))}
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Telegram
                </label>
                <input
                  type="text"
                  name="telegram"
                  value={formData.telegram}
                  onChange={handleChange}
                  placeholder="@username"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Work Information Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <BusinessOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Рабочая информация</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SelectField
                label="Должность"
                name="position"
                value={formData.position}
                options={positionOptions}
                required
              />

              <SelectField
                label="Отдел"
                name="department"
                value={formData.department}
                options={departmentOptions}
                required
              />

              <SelectField
                label="Роль"
                name="role"
                value={formData.role}
                options={roleOptions}
                required
              />

              <SelectField
                label="Непосредственный руководитель"
                name="supervisor"
                value={formData.supervisor}
                options={supervisorOptions}
              />

              <DatePicker
                label="Дата начала работы"
                value={formData.startDate}
                onChange={(date) => setFormData(prev => ({ ...prev, startDate: date }))}
                placeholder="Выберите дату"
              />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Табельный номер
                </label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  placeholder="Будет сгенерирован автоматически"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <DescriptionOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              </div>
              <h3 className="text-base font-bold text-slate-900">Дополнительная информация</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  О сотруднике
                </label>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Краткая информация о сотруднике, образование, опыт работы..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder:text-slate-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <AddressSearch
                  label="Адрес"
                  value={formData.address}
                  onChange={(address) => setFormData(prev => ({ ...prev, address }))}
                  placeholder="Начните вводить адрес..."
                />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Номер паспорта
                  </label>
                  <input
                    type="text"
                    name="passportNumber"
                    value={formData.passportNumber}
                    onChange={handleChange}
                    placeholder="ID XXXXXXX"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6">
          <Button variant="outline" onClick={() => navigate('/users')}>
            Назад
          </Button>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={handleCancel}>
              Отмена
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Создать пользователя
            </Button>
          </div>
        </div>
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
