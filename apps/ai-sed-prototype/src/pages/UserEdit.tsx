import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { DatePicker } from '../components/ui/DatePicker';
import { AddressSearch } from '../components/ui/AddressSearch';
import { PhoneInput, parsePhone } from '../components/ui/PhoneInput';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';
import { useUsers } from '../context/UsersContext';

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

export const UserEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getUserById, updateUser } = useUsers();

  // Find user by ID from context
  const user = getUserById(Number(id));

  // If user not found, redirect back
  if (!user) {
    navigate('/users');
    return null;
  }

  // Parse existing phone
  const parsedPhone = parsePhone(user.phone);
  const parsedAdditionalPhone = parsePhone(user.additionalPhone || '');

  // Form state - initialize from user data
  const [formData, setFormData] = useState({
    lastName: user.lastName || '',
    firstName: user.firstName || '',
    middleName: user.middleName || '',
    birthDate: user.birthDate || '1985-03-15',
    email: user.email,
    phoneCode: parsedPhone.code,
    phoneNumber: parsedPhone.number,
    additionalPhoneCode: parsedAdditionalPhone.code || '+996',
    additionalPhoneNumber: parsedAdditionalPhone.number || '',
    telegram: user.telegram || '',
    position: user.position,
    department: user.department,
    role: user.role,
    supervisor: user.supervisor || 'Не указан',
    startDate: user.startDate || '2020-10-05',
    employeeId: user.employeeId || 'FD-2024-0145',
    about: user.about || 'Высшее экономическое образование, MBA. Опыт работы в финансовой сфере более 15 лет.',
    address: user.address || '',
    passportNumber: user.passportNumber || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Combine phone code and number
    const phone = `${formData.phoneCode} ${formData.phoneNumber}`.trim();
    const additionalPhone = formData.additionalPhoneNumber
      ? `${formData.additionalPhoneCode} ${formData.additionalPhoneNumber}`.trim()
      : '';

    // Update user in context
    updateUser(Number(id), {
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

    navigate(`/users/${id}`, { state: { from: 'users', fromLabel: 'Пользователи', fromPath: '/users' } });
  };

  const handleCancel = () => {
    navigate(`/users/${id}`, { state: { from: 'users', fromLabel: 'Пользователи', fromPath: '/users' } });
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
              onClick={() => navigate(`/users/${id}`, { state: { from: 'users', fromLabel: 'Пользователи', fromPath: '/users' } })}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <ArrowBackOutlined sx={{ fontSize: 20 }} className="text-slate-700" />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">Редактирование профиля</h1>
              </div>
              <p className="text-sm text-slate-500">
                Все пользователи &gt; {user.name} &gt; Редактирование
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="p-6">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-24 h-24 rounded-2xl ${user.avatarColor} flex items-center justify-center text-white font-bold text-3xl mb-3`}>
              {user.initials}
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">{user.name}</h2>
            <p className="text-sm text-slate-600 mb-2">{user.position}</p>
            <Badge variant={user.isOnline ? 'success' : 'default'}>
              {user.status}
            </Badge>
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
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Отчество <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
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
              Сохранить
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};
