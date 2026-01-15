# Архитектура AI-СЭД

## Общий обзор

AI-СЭД построена на принципах **Multi-Agent Orchestration** с использованием микросервисной архитектуры. Каждый AI-агент представляет собой отдельный микросервис с собственной областью ответственности.

## Архитектурная диаграмма

```
┌─────────────────────────────────────────────────────────────┐
│                      Presentation Layer                      │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │  Web App    │  │  Mobile App  │  │  Admin Dashboard │   │
│  │  (Next.js)  │  │ (React Native)│  │                  │   │
│  └─────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway Layer                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Gateway (NestJS)                                │   │
│  │  - Authentication & Authorization                    │   │
│  │  - Rate Limiting                                     │   │
│  │  - Request Routing                                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI Agent Services Layer                   │
│                                                               │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │  Document        │  │  Workflow        │                 │
│  │  Intelligence    │  │  Orchestrator    │                 │
│  │  Agent (Level 3) │  │  Agent (Level 3) │                 │
│  └──────────────────┘  └──────────────────┘                 │
│                                                               │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │  RAG Knowledge   │  │  Compliance &    │                 │
│  │  Agent (Level 2) │  │  Audit Agent     │                 │
│  └──────────────────┘  │  (Level 2)       │                 │
│                        └──────────────────┘                 │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │  Predictive      │  │  Integration     │                 │
│  │  Analytics Agent │  │  Agent (Level 2) │                 │
│  │  (Level 2)       │  └──────────────────┘                 │
│  └──────────────────┘                                        │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      AI/ML Core Layer                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AI Engine (Python FastAPI)                          │   │
│  │  - LLM Integration (GPT-4/Claude/Llama 3)           │   │
│  │  - Embeddings Generation                             │   │
│  │  - OCR & Document Processing                         │   │
│  │  - ML Model Inference                                │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data & Integration Layer                │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │PostgreSQL│  │  Redis   │  │  Milvus  │  │  Kafka   │   │
│  │  (Main   │  │ (Cache & │  │ (Vector  │  │ (Message │   │
│  │   DB)    │  │ Session) │  │   DB)    │  │  Broker) │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  External Integrations                                │   │
│  │  - 1C (REST/OData)                                   │   │
│  │  - ЭСФ (Electronic Invoice System)                   │   │
│  │  - ЭТТН (Electronic Transport Document)              │   │
│  │  - УЦ КР (Certificate Authority)                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Компоненты системы

### 1. API Gateway (NestJS)

**Ответственность:**
- Единая точка входа для всех клиентов
- Аутентификация и авторизация (JWT)
- Маршрутизация запросов к микросервисам
- Rate limiting и security

**Технологии:**
- NestJS + TypeScript
- JWT Authentication
- Redis для сессий

### 2. Document Intelligence Agent (Level 3)

**Ответственность:**
- Автоматическая классификация документов (>95% точность)
- OCR распознавание (>98% точность для русского языка)
- Извлечение структурированных данных (ИНН, КПП, суммы, даты)
- Валидация документов

**Технологии:**
- NestJS + TypeScript
- Интеграция с AI Engine для ML-моделей
- Tesseract для OCR
- Custom ML models для классификации

### 3. Workflow Orchestrator Agent (Level 3)

**Ответственность:**
- Динамическое создание маршрутов согласования
- Автоматическая эскалация при нарушении SLA
- Делегирование задач
- Самообучение на исторических данных

**Технологии:**
- NestJS + TypeScript
- Kafka для событий
- Redis для состояния workflow

### 4. RAG Knowledge Agent (Level 2)

**Ответственность:**
- Семантический поиск по документам
- Ответы на вопросы на естественном языке
- Генерация саммари
- Сравнение документов

**Технологии:**
- NestJS + TypeScript
- Milvus (Vector Database)
- AI Engine для embeddings и generation

**RAG Pipeline:**
```
User Query → Embedding → Vector Search (Milvus) →
Context Retrieval → LLM Generation → Answer with Citations
```

### 5. Compliance & Audit Agent (Level 2)

**Ответственность:**
- Проверка соответствия политикам
- Контроль сроков договоров
- Формирование audit trail
- Выявление аномалий

**Технологии:**
- NestJS + TypeScript
- PostgreSQL для audit logs
- Rule engine для compliance проверок

### 6. Predictive Analytics Agent (Level 2)

**Ответственность:**
- Прогнозирование сроков согласования
- Выявление bottlenecks
- Анализ трендов
- Рекомендации по оптимизации

**Технологии:**
- NestJS + TypeScript
- AI Engine для ML-моделей прогнозирования
- Time series analysis

### 7. Integration Agent (Level 2)

**Ответственность:**
- Синхронизация с 1С
- Формирование ЭСФ/ЭТТН
- Мониторинг интеграций
- Автоматическое устранение расхождений

**Технологии:**
- NestJS + TypeScript
- REST/OData клиенты
- Retry-логика и circuit breakers

### 8. AI Engine (Python FastAPI)

**Ответственность:**
- LLM inference (GPT-4, Claude, Llama 3)
- Генерация embeddings
- ML-модели (классификация, NER)
- OCR обработка

**Технологии:**
- Python + FastAPI
- Transformers (HuggingFace)
- Sentence Transformers
- PyTorch
- Tesseract

## Data Flow Examples

### Пример 1: Загрузка и обработка документа

```
1. User uploads PDF → API Gateway
2. API Gateway → Document Intelligence Agent
3. Document Intelligence → AI Engine (OCR)
4. AI Engine returns extracted text
5. Document Intelligence → AI Engine (Classification)
6. AI Engine returns document type + confidence
7. Document Intelligence → AI Engine (Data Extraction)
8. AI Engine returns structured data (ИНН, суммы, даты)
9. Document Intelligence validates data
10. Document Intelligence → PostgreSQL (save document)
11. Document Intelligence → Milvus (store embeddings)
12. Document Intelligence → Kafka (publish event)
13. Workflow Orchestrator receives event → starts workflow
```

### Пример 2: RAG Query

```
1. User asks: "Найди договоры с Газпромнефтью за 2024"
2. Web App → API Gateway → RAG Knowledge Agent
3. RAG Agent → AI Engine (create query embedding)
4. RAG Agent → Milvus (vector similarity search)
5. Milvus returns top-k relevant document chunks
6. RAG Agent → AI Engine (LLM generation with context)
7. AI Engine generates answer with citations
8. RAG Agent → User (answer + source documents)
```

## Event-Driven Architecture

Используется Kafka для асинхронного взаимодействия между агентами:

**Events:**
- `document.uploaded` - Загружен новый документ
- `document.classified` - Документ классифицирован
- `workflow.started` - Запущен маршрут
- `workflow.step.completed` - Завершен шаг согласования
- `workflow.escalated` - Эскалация задачи
- `integration.1c.sync` - Синхронизация с 1С

## Security Architecture

### Authentication & Authorization

- JWT токены для API аутентификации
- Интеграция с Active Directory
- RBAC (Role-Based Access Control)
- Двухфакторная аутентификация (2FA)

### Data Security

- TLS 1.3 для всех соединений
- AES-256 шифрование данных в покое
- Шифрование чувствительных данных в БД
- Audit logging всех операций

### AI Security

- Private LLM deployment (данные не покидают инфраструктуру)
- Prompt injection protection
- Data Loss Prevention (DLP)
- Human-in-the-loop для критичных решений

## Scalability

### Horizontal Scaling

Все микросервисы являются stateless и могут масштабироваться горизонтально:

- API Gateway: 3-10 replicas
- Document Intelligence: 2-5 replicas
- RAG Knowledge: 2-5 replicas
- AI Engine: 2-4 replicas (GPU instances)

### Database Scaling

- PostgreSQL: Master-Slave репликация
- Redis: Redis Cluster для high availability
- Milvus: Distributed deployment

### Caching Strategy

- Redis для кэширования:
  - User sessions
  - API responses
  - Частые RAG queries
  - Справочники из 1С

## Monitoring & Observability

### Метрики

- Prometheus для сбора метрик
- Grafana для визуализации
- Custom метрики для AI-агентов:
  - Точность классификации
  - Время обработки документов
  - RAG response time
  - Latency для каждого агента

### Логирование

- Structured logging (JSON)
- Централизованное логирование (ELK Stack или Loki)
- Correlation IDs для трейсинга запросов

### Трейсинг

- Distributed tracing (Jaeger/Zipkin)
- Request flow visualization

## Disaster Recovery

- Automated backups (PostgreSQL, Redis)
- Point-in-time recovery
- Multi-region deployment capability
- RTO: < 4 hours
- RPO: < 15 minutes

## Development Practices

### CI/CD

- GitLab CI / GitHub Actions
- Automated testing (unit, integration, e2e)
- Docker containerization
- Kubernetes deployment
- Blue-green deployments

### Testing

- Unit tests (Jest для NestJS, pytest для Python)
- Integration tests
- E2E tests (Playwright/Cypress)
- Load testing (k6)
- AI model testing (accuracy metrics)

## Technology Stack Summary

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| API Gateway | NestJS, TypeScript, JWT |
| Microservices | NestJS, TypeScript, Kafka |
| AI/ML | Python, FastAPI, PyTorch, Transformers |
| Databases | PostgreSQL, Redis, Milvus |
| Message Broker | Apache Kafka |
| Container | Docker, Docker Compose |
| Orchestration | Kubernetes |
| Monitoring | Prometheus, Grafana |
| Logging | ELK Stack / Loki |

## Future Enhancements

1. **GraphQL API** для более гибких запросов
2. **Blockchain** для immutable audit trail
3. **Federated Learning** для улучшения моделей без передачи данных
4. **Voice Interface** для мобильного приложения
5. **Advanced Analytics** с ML-powered insights
