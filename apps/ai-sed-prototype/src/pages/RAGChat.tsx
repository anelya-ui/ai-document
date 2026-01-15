import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import SendOutlined from '@mui/icons-material/SendOutlined';
import AttachFileOutlined from '@mui/icons-material/AttachFileOutlined';
import MenuOutlined from '@mui/icons-material/MenuOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import ChatOutlined from '@mui/icons-material/ChatOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import GradingOutlined from '@mui/icons-material/GradingOutlined';
import ContactsOutlined from '@mui/icons-material/ContactsOutlined';
import HelpOutlineOutlined from '@mui/icons-material/HelpOutlineOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import SupportAgentOutlined from '@mui/icons-material/SupportAgentOutlined';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import { Toast } from '../components/ui/Toast';
import PictureAsPdfOutlined from '@mui/icons-material/PictureAsPdfOutlined';
import InsertDriveFileOutlined from '@mui/icons-material/InsertDriveFileOutlined';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: string;
}

export const RAGChat: React.FC = () => {
  const [isChatSidebarOpen, setIsChatSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'sources' | 'actions'>('sources');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [filterToday, setFilterToday] = useState(true);
  const [filterThisWeek, setFilterThisWeek] = useState(true);
  const [filterPeriod, setFilterPeriod] = useState(false);
  const [activeSession, setActiveSession] = useState('1');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  // История чатов
  const todaySessions = [
    { id: '1', title: 'Как создать новый договор?', time: '14:23' },
    { id: '2', title: 'Правила согласования для суммы >2М', time: '13:45' },
    { id: '3', title: 'Контакты юридического отдела', time: '11:30' },
  ];

  const yesterdaySessions = [
    { id: '4', title: 'Порядок подписания актов', time: '17:20' },
    { id: '5', title: 'Шаблоны документов', time: '15:10' },
  ];

  const thisWeekSessions = [
    { id: '6', title: 'Инструкция по работе с системой', time: '3 дня назад' },
    { id: '7', title: 'Процедура эскалации', time: '4 дня назад' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Симуляция ответа бота
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('договор') || lowerInput.includes('создать')) {
      return 'Для создания нового договора:\n\n1. Перейдите в раздел "Документы"\n2. Нажмите кнопку "+ Добавить документ"\n3. Выберите тип "Договор"\n4. Заполните необходимые поля\n5. Прикрепите файл договора\n6. Отправьте на согласование\n\nМогу помочь вам найти шаблон договора или создать черновик прямо сейчас. Что вам удобнее?';
    }

    if (lowerInput.includes('согласован') || lowerInput.includes('утвержд')) {
      return 'Процесс согласования документа:\n\n• Для сумм до 500,000 сом - 2 этапа согласования\n• Для сумм от 500,000 до 2,000,000 сом - 3 этапа\n• Для сумм свыше 2,000,000 сом - 4 этапа с участием генерального директора\n\nСредний срок согласования: 2-3 рабочих дня. Хотите посмотреть статус ваших документов на согласовании?';
    }

    if (lowerInput.includes('контакт') || lowerInput.includes('телефон')) {
      return 'Контакты отделов:\n\n📞 Юридический отдел: +996 555 123 456\n📞 Бухгалтерия: +996 555 234 567\n📞 Финансовый отдел: +996 555 345 678\n📞 Отдел закупок: +996 555 456 789\n\nРабочее время: Пн-Пт, 9:00-18:00\n\nКакой отдел вас интересует?';
    }

    if (lowerInput.includes('статистик') || lowerInput.includes('аналитик')) {
      return 'Текущая статистика:\n\n📊 Всего документов: 1,847\n📝 На согласовании: 24\n✅ Согласовано за месяц: 342\n📈 Средний срок обработки: 2.3 дня\n\nХотите увидеть более подробную аналитику по определенному типу документов или периоду?';
    }

    return 'Я AI-ассистент системы Partner Neft. Я могу помочь вам с:\n\n• Поиском информации в документах\n• Ответами на вопросы о процедурах\n• Созданием документов и задач\n• Поиском контактов и контрагентов\n• Статистикой и аналитикой\n\nЗадайте мне любой вопрос или выберите быструю команду ниже.';
  };

  const handleQuickAction = (action: string) => {
    setInputValue(action);
  };

  const handleOpenDocument = (docName: string) => {
    // Имитация открытия документа
    const message = `Открыть документ "${docName}"`;
    setInputValue(message);
  };

  const handleDownloadDocument = (docName: string) => {
    // Имитация скачивания документа
    setToast({ message: `Скачивание документа: ${docName}`, type: 'info' });
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Main Sidebar - Collapsed */}
      <Sidebar collapsed={true} />

      {/* Chat Layout */}
      <div className="flex-1 ml-20 flex">
        {/* Left Chat Sidebar - Collapsible */}
        {isChatSidebarOpen && (
          <div className="bg-white border-r border-slate-200 w-80 flex flex-col transition-all duration-300">
            {/* Header with Close Button */}
            <div className="p-4 pb-0 flex justify-end">
              <button
                onClick={() => setIsChatSidebarOpen(false)}
                className="p-1 hover:bg-slate-100 rounded transition-colors text-slate-600"
              >
                <CloseOutlined sx={{ fontSize: 20 }} />
              </button>
            </div>

            {/* New Chat Button */}
            <div className="p-4">
              <Button variant="primary" className="w-full">
                Новый чат
              </Button>
            </div>

            {/* Filters */}
            <div className="px-4 py-4 border-t border-b border-slate-200">
              <h3 className="text-xs font-bold text-slate-900 uppercase mb-3">Фильтры</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterToday}
                    onChange={(e) => setFilterToday(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">Сегодня</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterThisWeek}
                    onChange={(e) => setFilterThisWeek(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">Эта неделя</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterPeriod}
                    onChange={(e) => setFilterPeriod(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">Период</span>
                </label>
              </div>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto">
              {/* СЕГОДНЯ */}
              {filterToday && (
                <div className="px-4 pb-4">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Сегодня</h3>
                  <div className="space-y-2">
                    {todaySessions.map((session) => (
                      <button
                        key={session.id}
                        onClick={() => setActiveSession(session.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all ${
                          activeSession === session.id
                            ? 'border-2 border-blue-600 bg-blue-50'
                            : 'border border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                        }`}
                      >
                        <p className="text-sm font-medium text-slate-900 mb-1">{session.title}</p>
                        <p className="text-xs text-slate-500">{session.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ВЧЕРА */}
              {filterToday && (
                <div className="px-4 pb-4">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Вчера</h3>
                  <div className="space-y-2">
                    {yesterdaySessions.map((session) => (
                      <button
                        key={session.id}
                        onClick={() => setActiveSession(session.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all ${
                          activeSession === session.id
                            ? 'border-2 border-blue-600 bg-blue-50'
                            : 'border border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                        }`}
                      >
                        <p className="text-sm font-medium text-slate-900 mb-1">{session.title}</p>
                        <p className="text-xs text-slate-500">{session.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ЭТА НЕДЕЛЯ */}
              {filterThisWeek && (
                <div className="px-4 pb-4">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Эта неделя</h3>
                  <div className="space-y-2">
                    {thisWeekSessions.map((session) => (
                      <button
                        key={session.id}
                        onClick={() => setActiveSession(session.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all ${
                          activeSession === session.id
                            ? 'border-2 border-blue-600 bg-blue-50'
                            : 'border border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                        }`}
                      >
                        <p className="text-sm font-medium text-slate-900 mb-1">{session.title}</p>
                        <p className="text-xs text-slate-500">{session.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer - User Initials */}
            <div className="p-4 border-t border-slate-200">
              <button className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors">
                <span className="text-white font-bold text-sm">ДЭ</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Header */}
          <div className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsChatSidebarOpen(!isChatSidebarOpen)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <MenuOutlined sx={{ fontSize: 20 }} className="text-slate-600" />
                </button>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <SmartToyOutlined sx={{ fontSize: 20 }} className="text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">RAG чат бот</h2>
                  <p className="text-xs text-slate-600">AI Онлайн • Смарт-поиск по всем базам знаний</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <SettingsOutlined sx={{ fontSize: 20 }} className="text-slate-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              // Welcome Screen
              <div className="max-w-xl mx-auto">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  {/* Icon */}
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <ChatOutlined sx={{ fontSize: 24 }} className="text-blue-600" />
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="text-xl font-bold text-slate-900 text-center mb-2">
                    Привет! Я AI-ассистент Partner Neft
                  </h1>

                  {/* Description */}
                  <p className="text-center text-slate-600 mb-4 text-xs">
                    Я могу помочь вам с различными задачами и ответить на вопросы о системе, документах и процедурах компании.
                  </p>

                  {/* Capabilities */}
                  <div className="space-y-1 mb-3">
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-900">
                          <span className="font-semibold">Поиск информации</span> в документах и базе знаний
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-900">
                          <span className="font-semibold">Ответы на вопросы</span> о процедурах и регламентах
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-900">
                          <span className="font-semibold">Создание документов</span> и заполнение форм
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircleOutlined sx={{ fontSize: 14 }} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-900">
                          <span className="font-semibold">Проверка данных</span> и аналитика
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Prompt Text */}
                  <p className="text-center text-slate-700 font-medium mb-2 text-xs">
                    Задайте вопрос или выберите тему:
                  </p>

                  {/* Quick Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleQuickAction('Как работать с документами?')}
                      className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
                    >
                      <DescriptionOutlined sx={{ fontSize: 18 }} className="text-slate-900" />
                      <span className="text-xs font-medium text-slate-900">Документы</span>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Какие есть процедуры согласования?')}
                      className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
                    >
                      <GradingOutlined sx={{ fontSize: 18 }} className="text-slate-900" />
                      <span className="text-xs font-medium text-slate-900">Процедуры</span>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Покажи контакты отделов')}
                      className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
                    >
                      <ContactsOutlined sx={{ fontSize: 18 }} className="text-slate-900" />
                      <span className="text-xs font-medium text-slate-900">Контакты</span>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Ответь на частые вопросы')}
                      className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
                    >
                      <HelpOutlineOutlined sx={{ fontSize: 18 }} className="text-slate-900" />
                      <span className="text-xs font-medium text-slate-900">Частые вопросы</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Messages
              <div className="max-w-3xl mx-auto space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'bot' ? 'bg-blue-600' : 'bg-slate-600'
                      }`}
                    >
                      {message.sender === 'bot' ? (
                        <SmartToyOutlined sx={{ fontSize: 18 }} className="text-white" />
                      ) : (
                        <PersonOutlined sx={{ fontSize: 18 }} className="text-white" />
                      )}
                    </div>
                    <div className={`flex-1 ${message.sender === 'user' ? 'flex justify-end' : ''}`}>
                      <div
                        className={`inline-block px-4 py-3 rounded-lg ${
                          message.sender === 'bot'
                            ? 'bg-slate-100 text-slate-900'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === 'bot' ? 'text-slate-500' : 'text-blue-100'
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString('ru-RU', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <SmartToyOutlined sx={{ fontSize: 18 }} className="text-white" />
                    </div>
                    <div className="bg-slate-100 px-4 py-3 rounded-lg">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 p-4 bg-white">
            <div className="flex items-center space-x-2 px-4">
              <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <AttachFileOutlined sx={{ fontSize: 20 }} />
              </button>
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Напишите сообщение..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="w-full"
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <SendOutlined sx={{ fontSize: 20 }} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Sources and Actions */}
        <div className="w-80 bg-white border-l border-slate-200 flex flex-col">
          {/* Tabs Header */}
          <div className="border-b border-slate-200">
            <div className="flex h-14">
              <button
                onClick={() => setActiveTab('sources')}
                className="flex-1 flex items-center justify-center text-base font-semibold transition-all relative"
              >
                <span className={activeTab === 'sources' ? 'text-blue-600' : 'text-slate-900 hover:text-blue-600'}>
                  Источники
                </span>
                {activeTab === 'sources' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('actions')}
                className="flex-1 flex items-center justify-center text-base font-semibold transition-all relative"
              >
                <span className={activeTab === 'actions' ? 'text-blue-600' : 'text-slate-900 hover:text-blue-600'}>
                  Действия
                </span>
                {activeTab === 'actions' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'sources' ? (
              // Sources Tab
              <>
                {/* Document Cards */}
                <div className="space-y-3">
                  {/* Document 1 - PDF */}
                  <div className="border border-slate-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                        <PictureAsPdfOutlined sx={{ fontSize: 20 }} className="text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 mb-1">Договор поставки 2024-456.pdf</p>
                        <p className="text-xs text-slate-600">PDF • 12 страниц • 2.4 МБ</p>
                      </div>
                    </div>

                    {/* Relevance Info */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-full bg-slate-100 rounded-full h-2 w-20">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                        </div>
                        <span className="text-xs font-semibold text-green-600">92%</span>
                      </div>
                      <span className="text-xs text-slate-600">Релевантность</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                      <span>Упоминания: 15</span>
                      <span>Стр: 2, 5, 8-10</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenDocument('Договор поставки 2024-456.pdf')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors"
                      >
                        <OpenInNewOutlined sx={{ fontSize: 14 }} />
                        <span>Открыть</span>
                      </button>
                      <button
                        onClick={() => handleDownloadDocument('Договор поставки 2024-456.pdf')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-slate-100 text-slate-700 rounded text-xs font-medium hover:bg-slate-200 transition-colors"
                      >
                        <DownloadOutlined sx={{ fontSize: 14 }} />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>

                  {/* Document 2 - DOCX */}
                  <div className="border border-slate-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                        <InsertDriveFileOutlined sx={{ fontSize: 20 }} className="text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 mb-1">Спецификация продукции.docx</p>
                        <p className="text-xs text-slate-600">DOCX • 8 страниц • 1.2 МБ</p>
                      </div>
                    </div>

                    {/* Relevance Info */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-full bg-slate-100 rounded-full h-2 w-20">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                        </div>
                        <span className="text-xs font-semibold text-blue-600">87%</span>
                      </div>
                      <span className="text-xs text-slate-600">Релевантность</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                      <span>Упоминания: 8</span>
                      <span>Стр: 1, 3-4, 7</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenDocument('Спецификация продукции.docx')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors"
                      >
                        <OpenInNewOutlined sx={{ fontSize: 14 }} />
                        <span>Открыть</span>
                      </button>
                      <button
                        onClick={() => handleDownloadDocument('Спецификация продукции.docx')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-slate-100 text-slate-700 rounded text-xs font-medium hover:bg-slate-200 transition-colors"
                      >
                        <DownloadOutlined sx={{ fontSize: 14 }} />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>

                  {/* Document 3 - PDF */}
                  <div className="border border-slate-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                        <PictureAsPdfOutlined sx={{ fontSize: 20 }} className="text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 mb-1">Приложение №1 ТТН.pdf</p>
                        <p className="text-xs text-slate-600">PDF • 5 страниц • 890 КБ</p>
                      </div>
                    </div>

                    {/* Relevance Info */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-full bg-slate-100 rounded-full h-2 w-20">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        <span className="text-xs font-semibold text-yellow-600">75%</span>
                      </div>
                      <span className="text-xs text-slate-600">Релевантность</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                      <span>Упоминания: 5</span>
                      <span>Стр: 1-2, 4</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenDocument('Приложение №1 ТТН.pdf')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors"
                      >
                        <OpenInNewOutlined sx={{ fontSize: 14 }} />
                        <span>Открыть</span>
                      </button>
                      <button
                        onClick={() => handleDownloadDocument('Приложение №1 ТТН.pdf')}
                        className="flex-1 flex items-center justify-center space-x-1 py-1.5 bg-slate-100 text-slate-700 rounded text-xs font-medium hover:bg-slate-200 transition-colors"
                      >
                        <DownloadOutlined sx={{ fontSize: 14 }} />
                        <span>Скачать</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              // Actions Tab
              <>
                {/* Search Input */}
                <div className="mb-6">
                  <Input
                    type="search"
                    placeholder="Поиск действий..."
                    icon={<SearchOutlined sx={{ fontSize: 18 }} />}
                  />
                </div>

                {/* СОЗДАТЬ */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Создать</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('Как создать новый договор?')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <DescriptionOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Создать документ</p>
                        <p className="text-xs text-slate-600">Договор, счет, акт</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Как создать новую задачу с дедлайном?')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <AssignmentOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Создать задачу</p>
                        <p className="text-xs text-slate-600">С дедлайном</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* НАЙТИ */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Найти</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('Найти документ по номеру или названию')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                        <DescriptionOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Документ</p>
                        <p className="text-xs text-slate-600">Поиск по базе</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Найти информацию о контрагенте')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                        <BusinessOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Контрагента</p>
                        <p className="text-xs text-slate-600">База контрагентов</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Показать мои текущие задачи')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                        <FolderOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Задачу</p>
                        <p className="text-xs text-slate-600">Текущие и архив</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* АНАЛИТИКА */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Аналитика</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('Показать статистику документов за текущий период')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <BarChartOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Статистика</p>
                        <p className="text-xs text-slate-600">Текущий период</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Показать срочные согласования, которые требуют внимания')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                        <TrendingUpOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Срочные</p>
                        <p className="text-xs text-slate-600">Требуют внимания</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* ПОМОЩЬ */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">Помощь</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('Открыть базу знаний с инструкциями по работе')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                        <MenuBookOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">База знаний</p>
                        <p className="text-xs text-slate-600">Инструкции</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Связаться с технической поддержкой')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                        <SupportAgentOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Поддержка</p>
                        <p className="text-xs text-slate-600">Техподдержка</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* AI АГЕНТЫ */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-600 uppercase mb-3">AI Агенты</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('Открыть агент соответствия для контроля и аудита')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <SmartToyOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Соответствие</p>
                        <p className="text-xs text-slate-600">Контроль и аудит</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Открыть агент аналитики для прогнозов')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                        <BarChartOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Аналитика</p>
                        <p className="text-xs text-slate-600">Прогнозы</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleQuickAction('Открыть агент интеграции с 1С и ЭСФ')}
                      className="w-full flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                        <LayersOutlined sx={{ fontSize: 18 }} className="text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-slate-900">Интеграции</p>
                        <p className="text-xs text-slate-600">1С, ЭСФ</p>
                      </div>
                    </button>
                  </div>
                </div>
              </>
            )}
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
    </div>
  );
};
