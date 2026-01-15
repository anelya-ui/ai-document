# AI-СЭД Web Application

Веб-интерфейс для AI-агентной системы электронного документооборота.

## Технологии

- **Next.js 14** - React фреймворк
- **TypeScript** - Типизированный JavaScript
- **Tailwind CSS** - Utility-first CSS фреймворк
- **Radix UI** - Компоненты UI
- **React Query** - Управление серверным состоянием
- **Zustand** - Управление клиентским состоянием
- **Axios** - HTTP клиент

## Основные возможности

- Аутентификация и авторизация
- Управление документами (CRUD)
- Загрузка и просмотр файлов
- Работа с маршрутами согласования
- RAG чат-бот для поиска по документам
- Dashboard с аналитикой
- Уведомления в реальном времени
- Мобильная адаптация

## Запуск

```bash
npm install
npm run dev
```

Приложение будет доступно на `http://localhost:3100`

## Переменные окружения

Создайте файл `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Структура проекта

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── ...             # Other pages
├── components/          # React компоненты
├── lib/                # Утилиты и конфигурация
├── hooks/              # Custom React hooks
├── contexts/           # React contexts
└── styles/             # Глобальные стили
```

## Сборка для production

```bash
npm run build
npm start
```
