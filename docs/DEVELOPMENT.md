# Руководство разработчика

## Начало работы

### Требования

- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- Git

### Установка

```bash
# Клонирование репозитория
git clone <repository-url>
cd ai-doc

# Установка зависимостей
npm install

# Копирование .env файлов
cp services/api-gateway/.env.example services/api-gateway/.env
cp apps/web/.env.local.example apps/web/.env.local
```

### Запуск в режиме разработки

#### Вариант 1: Docker Compose (рекомендуется)

```bash
# Запуск всех сервисов
docker-compose up -d

# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down
```

Доступ к сервисам:
- Web App: http://localhost:3100
- API Gateway: http://localhost:3000
- API Docs: http://localhost:3000/api/docs
- AI Engine: http://localhost:8000

#### Вариант 2: Локальная разработка

Сначала запустите инфраструктурные сервисы:

```bash
docker-compose up -d postgres redis kafka milvus
```

Затем запустите сервисы локально:

```bash
# Terminal 1: API Gateway
cd services/api-gateway
npm install
npm run dev

# Terminal 2: Document Intelligence
cd services/document-intelligence
npm install
npm run dev

# Terminal 3: AI Engine
cd services/ai-engine
pip install -r requirements.txt
python src/main.py

# Terminal 4: Web App
cd apps/web
npm install
npm run dev
```

## Структура проекта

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
│   └── terraform/            # Terraform configs (if used)
├── docs/                      # Документация
├── docker-compose.yml         # Docker Compose для разработки
└── package.json              # Root workspace config
```

## Code Style & Conventions

### TypeScript/JavaScript

Используем ESLint + Prettier:

```bash
# Проверка
npm run lint

# Автофикс
npm run lint:fix
```

**Правила:**
- Используйте TypeScript строго типизированный код
- Избегайте `any`, используйте `unknown` или конкретные типы
- Именование: camelCase для переменных, PascalCase для классов
- Функциональное программирование где возможно

**Пример:**

```typescript
// ✅ Good
interface UserDto {
  id: string;
  username: string;
  email: string;
}

async function getUser(id: string): Promise<UserDto> {
  // implementation
}

// ❌ Bad
function getUser(id: any): any {
  // implementation
}
```

### Python

Используем Black + flake8 + mypy:

```bash
# Форматирование
black src/

# Проверка
flake8 src/
mypy src/
```

**Правила:**
- PEP 8 style guide
- Type hints для всех функций
- Docstrings для публичных функций
- snake_case для переменных и функций

**Пример:**

```python
# ✅ Good
def classify_document(file_path: str) -> ClassificationResult:
    """
    Classify a document based on its content.

    Args:
        file_path: Path to the document file

    Returns:
        Classification result with confidence score
    """
    # implementation
    pass

# ❌ Bad
def classifyDocument(filePath):
    # implementation
    pass
```

## Git Workflow

### Branching Strategy

Используем Git Flow:

- `main` - production код
- `develop` - development branch
- `feature/*` - новые фичи
- `bugfix/*` - исправления багов
- `hotfix/*` - срочные исправления для production

### Commit Messages

Формат: `<type>(<scope>): <subject>`

**Types:**
- `feat` - новая функциональность
- `fix` - исправление бага
- `docs` - изменения в документации
- `style` - форматирование, отсутствие изменений кода
- `refactor` - рефакторинг
- `test` - добавление тестов
- `chore` - обновление зависимостей, конфигов

**Примеры:**

```
feat(document-intelligence): add OCR support for handwriting
fix(api-gateway): resolve CORS issue for mobile app
docs(readme): update installation instructions
refactor(rag): optimize vector search query
```

### Pull Request Process

1. Создайте feature branch из `develop`
2. Реализуйте изменения
3. Добавьте тесты
4. Убедитесь, что все тесты проходят: `npm test`
5. Создайте PR в `develop`
6. Code review от минимум 1 разработчика
7. Merge после approval

## Тестирование

### Unit Tests

**NestJS:**

```typescript
describe('DocumentsService', () => {
  let service: DocumentsService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [DocumentsService],
    }).compile();

    service = module.get<DocumentsService>(DocumentsService);
  });

  it('should create a document', async () => {
    const result = await service.create({ title: 'Test' });
    expect(result).toBeDefined();
  });
});
```

Запуск:
```bash
npm test                  # Все тесты
npm test -- --watch      # Watch mode
npm test -- --coverage   # С coverage
```

**Python:**

```python
def test_classify_document():
    result = classify_document("test.pdf")
    assert result.confidence > 0.9
    assert result.document_type == "contract"
```

Запуск:
```bash
pytest                    # Все тесты
pytest --cov              # С coverage
```

### Integration Tests

```typescript
describe('Documents API', () => {
  it('POST /documents should create document', async () => {
    return request(app.getHttpServer())
      .post('/documents')
      .send({ title: 'Test Document' })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
      });
  });
});
```

### E2E Tests

Используем Playwright для фронтенда:

```typescript
test('user can create document', async ({ page }) => {
  await page.goto('http://localhost:3100/documents');
  await page.click('button:has-text("Create")');
  await page.fill('input[name="title"]', 'Test Document');
  await page.click('button:has-text("Save")');
  await expect(page.locator('.success-message')).toBeVisible();
});
```

## Debugging

### Backend (NestJS)

Добавьте в `.vscode/launch.json`:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Debug NestJS",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "start:debug"],
  "console": "integratedTerminal"
}
```

### Frontend (Next.js)

```json
{
  "type": "node",
  "request": "launch",
  "name": "Next.js: debug",
  "cwd": "${workspaceFolder}/apps/web",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev"],
  "port": 9229
}
```

### Docker Debugging

```bash
# Attach to running container
docker-compose exec api-gateway sh

# View logs
docker-compose logs -f api-gateway

# Inspect container
docker inspect ai-sed_api-gateway_1
```

## Performance

### Database

- Используйте индексы для часто запрашиваемых полей
- Избегайте N+1 queries
- Используйте batch operations где возможно

### API

- Реализуйте pagination для списков
- Используйте Redis для кэширования
- Rate limiting для защиты от DDoS

### Frontend

- Lazy loading для компонентов
- Image optimization
- Code splitting
- Кэширование API запросов

## Troubleshooting

### Проблема: Port already in use

```bash
# Найти процесс на порту
lsof -i :3000

# Убить процесс
kill -9 <PID>
```

### Проблема: Docker out of memory

```bash
# Увеличить memory limit в Docker Desktop
# Settings → Resources → Memory → 8GB+

# Очистить неиспользуемые контейнеры
docker system prune -a
```

### Проблема: Kafka connection issues

```bash
# Перезапустить Kafka
docker-compose restart kafka zookeeper

# Проверить логи
docker-compose logs kafka
```

## Best Practices

1. **Всегда используйте TypeScript типы**
2. **Пишите тесты для новой функциональности**
3. **Документируйте API с помощью Swagger/OpenAPI**
4. **Логируйте важные события**
5. **Обрабатывайте ошибки корректно**
6. **Используйте environment variables для конфигурации**
7. **Никогда не коммитьте секреты**
8. **Code review обязателен**

## Полезные команды

```bash
# Workspace commands
npm run dev              # Запуск всех сервисов
npm run build           # Сборка всех сервисов
npm run test            # Запуск всех тестов
npm run lint            # Проверка кода

# Docker
docker-compose up -d    # Запуск в фоне
docker-compose down     # Остановка
docker-compose logs -f  # Просмотр логов
docker-compose ps       # Статус контейнеров

# Kubernetes
kubectl get pods -n ai-sed              # Список pods
kubectl logs -f pod-name -n ai-sed      # Логи pod
kubectl describe pod pod-name -n ai-sed # Детали pod
kubectl exec -it pod-name -n ai-sed sh  # Подключение к pod
```

## Дополнительные ресурсы

- [NestJS Documentation](https://docs.nestjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
