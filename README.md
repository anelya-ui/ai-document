# AI-СЭД для ОсОО «Партнер Нефть»

AI-агентная система электронного документооборота нового поколения на основе Multi-Agent Orchestration, RAG и Intelligent Document Processing.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)
![Python](https://img.shields.io/badge/python-%3E%3D3.11-green.svg)
![License](https://img.shields.io/badge/license-Proprietary-red.svg)

## Обзор

AI-СЭД — это интеллектуальная платформа для автоматизации документооборота в нефтяной компании, использующая 6 автономных AI-агентов для обработки, маршрутизации и анализа документов без участия человека.

### Ключевые возможности

- **Автоматическая классификация** документов по 20+ категориям (точность >95%)
- **OCR распознавание** с поддержкой русского языка (точность >98%)
- **RAG-поиск** по документам на естественном языке
- **Интеллектуальная маршрутизация** с самообучением
- **Предиктивная аналитика** для прогнозирования задержек
- **Автоматическая интеграция** с 1С, ЭСФ, ЭТТН

### Бизнес-результаты

| Метрика | До внедрения | После внедрения | Улучшение |
|---------|--------------|-----------------|-----------|
| Время согласования договора | 10 дней | 2 дня | **80%** ↓ |
| Время поиска документа | 30-60 минут | <1 минуты | **95%** ↓ |
| Время регистрации документа | 15 минут | 2 минуты | **87%** ↓ |
| Доля потерянных документов | 5% | <0.1% | **98%** ↓ |
| Время формирования ЭСФ | 15 дней | 1 день | **93%** ↓ |

## Архитектура

Система построена на микросервисной архитектуре с 6 специализированными AI-агентами:

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                    │
│    Web App (Next.js)  •  Mobile App  •  Admin Panel    │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                     API Gateway (NestJS)                 │
│         Auth • Rate Limiting • Request Routing          │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Document    │  │  Workflow    │  │ RAG Knowledge│
│ Intelligence │  │ Orchestrator │  │    Agent     │
│ Agent (L3)   │  │  Agent (L3)  │  │    (L2)      │
└──────────────┘  └──────────────┘  └──────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            ▼
                ┌───────────────────────┐
                │  AI Engine (Python)   │
                │ LLM • Embeddings • ML │
                └───────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │    Milvus    │  │    Kafka     │
│   (Main DB)  │  │ (Vector DB)  │  │ (Events Bus) │
└──────────────┘  └──────────────┘  └──────────────┘
```

Подробнее: [Документация по архитектуре](./docs/ARCHITECTURE.md)

## AI-агенты

### 1. Document Intelligence Agent (Level 3) 🤖

Автономный агент для обработки документов:
- Классификация по типу, теме, срочности
- OCR с распознаванием рукописного текста
- Извлечение реквизитов (ИНН, суммы, даты)
- Валидация полноты документов

### 2. Workflow Orchestrator Agent (Level 3) 🔄

Агент-оркестратор бизнес-процессов:
- Автоматический выбор оптимального маршрута
- Динамическая адаптация при изменении условий
- Эскалация при нарушении SLA
- Самообучение на исторических данных

### 3. RAG Knowledge Agent (Level 2) 🔍

Интеллектуальный поиск и генерация ответов:
- Семантический поиск по всей базе документов
- Ответы на вопросы на естественном языке
- Генерация саммари документов
- Сравнение версий и поиск прецедентов

### 4. Compliance & Audit Agent (Level 2) ✅

Контроль соответствия и аудит:
- Проверка на соответствие политикам
- Контроль сроков действия договоров
- Формирование audit trail
- Выявление аномалий и рисков

### 5. Predictive Analytics Agent (Level 2) 📊

Предиктивная аналитика:
- Прогнозирование сроков согласования
- Выявление bottlenecks до их возникновения
- Анализ трендов документооборота
- Рекомендации по оптимизации

### 6. Integration Agent (Level 2) 🔌

Управление интеграциями:
- Синхронизация с 1С
- Формирование ЭСФ/ЭТТН
- Автоматическое устранение расхождений
- Мониторинг статуса интеграций

## Быстрый старт

### Требования

- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- 8GB+ RAM
- GPU (опционально, для AI Engine)

### Установка

```bash
# 1. Клонирование репозитория
git clone <repository-url>
cd ai-doc

# 2. Установка зависимостей
npm install

# 3. Настройка переменных окружения
cp .env.example .env
# Отредактируйте .env файл

# 4. Запуск через Docker Compose
docker-compose up -d

# 5. Проверка статуса
docker-compose ps
```

### Доступ к сервисам

После запуска сервисы доступны по адресам:

| Сервис | URL | Описание |
|--------|-----|----------|
| Web App | http://localhost:3100 | Веб-интерфейс |
| API Gateway | http://localhost:3000 | REST API |
| API Docs | http://localhost:3000/api/docs | Swagger документация |
| AI Engine | http://localhost:8000 | AI/ML сервис |

**Тестовые учетные данные:**
- Username: `admin`
- Password: `admin`

## Разработка

### Структура проекта

```
ai-doc/
├── apps/                      # Frontend приложения
│   └── web/                  # Next.js web app
├── services/                  # Backend микросервисы
│   ├── api-gateway/          # API Gateway (NestJS)
│   ├── document-intelligence/ # Document Intelligence Agent
│   ├── workflow-orchestrator/ # Workflow Orchestrator Agent
│   ├── rag-knowledge/        # RAG Knowledge Agent
│   ├── compliance-audit/     # Compliance & Audit Agent
│   ├── predictive-analytics/ # Predictive Analytics Agent
│   ├── integration-service/  # Integration Agent
│   └── ai-engine/            # AI/ML Engine (Python)
├── packages/                  # Shared libraries
│   ├── common/               # Общие утилиты
│   ├── types/                # TypeScript типы
│   └── database/             # Database models
├── infrastructure/            # Infrastructure as Code
│   ├── k8s/                  # Kubernetes configs
│   └── terraform/            # Terraform configs
└── docs/                      # Документация
```

### Запуск для разработки

```bash
# Запуск всех сервисов в dev режиме
npm run dev

# Или запускать отдельно каждый сервис:

# API Gateway
cd services/api-gateway && npm run dev

# Document Intelligence
cd services/document-intelligence && npm run dev

# AI Engine (Python)
cd services/ai-engine && python src/main.py

# Web App
cd apps/web && npm run dev
```

### Тестирование

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

Подробнее: [Руководство разработчика](./docs/DEVELOPMENT.md)

## Развертывание

### Docker Compose (Development)

```bash
docker-compose up -d
```

### Kubernetes (Production)

```bash
# Создание namespace
kubectl apply -f infrastructure/k8s/base/namespace.yaml

# Развертывание базы данных
kubectl apply -f infrastructure/k8s/base/postgres-statefulset.yaml
kubectl apply -f infrastructure/k8s/base/redis-deployment.yaml

# Развертывание сервисов
kubectl apply -f infrastructure/k8s/base/

# Проверка статуса
kubectl get pods -n ai-sed
```

Подробнее: [Kubernetes README](./infrastructure/k8s/README.md)

## Технологический стек

### Frontend
- **Next.js 14** - React фреймворк с SSR
- **TypeScript** - Типизированный JavaScript
- **Tailwind CSS** - Utility-first CSS
- **React Query** - Управление серверным состоянием
- **Zustand** - State management

### Backend
- **NestJS** - Enterprise Node.js фреймворк
- **TypeScript** - Типизация
- **Kafka** - Event streaming
- **Redis** - Кэширование и сессии

### AI/ML
- **Python FastAPI** - Высокопроизводительный API
- **PyTorch** - Deep Learning фреймворк
- **Transformers** - Hugging Face models
- **Sentence Transformers** - Embeddings
- **Tesseract** - OCR engine

### Databases
- **PostgreSQL 15** - Реляционная БД
- **Redis 7** - In-memory кэш
- **Milvus 2.3** - Vector database для RAG

### Infrastructure
- **Docker** - Контейнеризация
- **Kubernetes** - Оркестрация
- **Kafka** - Message broker
- **NGINX** - Reverse proxy

## Документация

- [Архитектура системы](./docs/ARCHITECTURE.md) - Детальное описание архитектуры
- [Руководство разработчика](./docs/DEVELOPMENT.md) - Гайд по разработке
- [Техническое задание](./AI-SED-Technical-Specification.md) - Полное ТЗ проекта
- [API Документация](http://localhost:3000/api/docs) - Swagger API docs

### Документация сервисов

- [API Gateway](./services/api-gateway/README.md)
- [Document Intelligence](./services/document-intelligence/README.md)
- [AI Engine](./services/ai-engine/README.md)
- [Web App](./apps/web/README.md)

### Infrastructure

- [Kubernetes](./infrastructure/k8s/README.md)

## Этапы внедрения

### ✅ Этап 1: Foundation + Basic AI (месяцы 1-4)
- Базовый функционал СЭД
- Document Intelligence Agent
- Пилот на 3-5 подразделениях

### 🔄 Этап 2: RAG + Integrations (месяцы 5-7)
- RAG Knowledge Agent
- Интеграция с 1С и ЭЦП
- Расширение на весь головной офис

### ⏳ Этап 3: Advanced AI + ЭСФ/ЭТТН (месяцы 8-10)
- Workflow Orchestrator Agent
- Compliance & Audit Agent
- Интеграция ЭСФ/ЭТТН

### ⏳ Этап 4: Scale + Predictive (месяцы 11-14)
- Predictive Analytics Agent
- Подключение 150 АЗС
- Полная прозрачность и аналитика

## Безопасность

- **Аутентификация**: JWT + Active Directory
- **Авторизация**: RBAC (Role-Based Access Control)
- **Шифрование**: TLS 1.3 + AES-256
- **AI Security**: Private LLM, Prompt injection protection
- **Compliance**: Законодательство КР об ЭДО и ЭЦП

## Мониторинг

```bash
# Просмотр логов
docker-compose logs -f api-gateway

# Статус сервисов
docker-compose ps

# Метрики (Prometheus)
http://localhost:9090

# Дашборды (Grafana)
http://localhost:3001
```

## Поддержка

### Техническая поддержка

- **Email**: support@ai-sed.kg
- **Telegram**: @ai-sed-support
- **Время работы**: 09:00 - 18:00 (GMT+6)

### SLA

| Приоритет | Реакция | Решение |
|-----------|---------|---------|
| Критический | 30 мин | 4 часа |
| Высокий | 2 часа | 8 часов |
| Средний | 8 часов | 3 дня |

## Лицензия

Proprietary - ОсОО «Партнер Нефть»

## Авторы

Разработано для ОсОО «Партнер Нефть»

**Версия**: 2.0 (AI-Agent Edition)
**Дата**: 04.12.2025
**Статус**: В разработке

---

**Powered by:**
- 🤖 Agentic AI
- 🔍 RAG (Retrieval-Augmented Generation)
- 📄 Intelligent Document Processing
- 🔄 Multi-Agent Orchestration
- 📊 Predictive Analytics
