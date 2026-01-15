# Contributing to AI-СЭД

Спасибо за интерес к проекту! Это руководство поможет вам начать контрибутить в AI-СЭД.

## Прежде чем начать

1. Прочитайте [README.md](./README.md) для понимания проекта
2. Ознакомьтесь с [архитектурой](./docs/ARCHITECTURE.md)
3. Изучите [руководство разработчика](./docs/DEVELOPMENT.md)

## Как контрибутить

### Сообщение об ошибках

Если вы нашли баг:

1. Проверьте, не был ли баг уже зарепортен в Issues
2. Создайте новый Issue с тегом `bug`
3. Опишите:
   - Шаги для воспроизведения
   - Ожидаемое поведение
   - Фактическое поведение
   - Скриншоты (если применимо)
   - Версия системы и окружение

### Предложение новых функций

1. Создайте Issue с тегом `feature`
2. Опишите:
   - Зачем нужна функция
   - Как она должна работать
   - Примеры использования

### Pull Requests

#### Процесс

1. **Fork** репозитория
2. **Clone** вашего fork:
   ```bash
   git clone https://github.com/your-username/ai-sed.git
   ```
3. Создайте **feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```
4. Внесите изменения
5. **Commit** изменения:
   ```bash
   git commit -m "feat(module): add amazing feature"
   ```
6. **Push** в ваш fork:
   ```bash
   git push origin feature/amazing-feature
   ```
7. Создайте **Pull Request** в основной репозиторий

#### Требования к PR

- ✅ Код проходит все тесты: `npm test`
- ✅ Код проходит линтер: `npm run lint`
- ✅ Добавлены тесты для новой функциональности
- ✅ Обновлена документация (если нужно)
- ✅ Commit messages следуют Conventional Commits
- ✅ PR содержит описание изменений

## Code Style

### TypeScript/JavaScript

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
}

async function getUser(id: string): Promise<User> {
  // Implementation
}

// ❌ Bad
function getUser(id: any): any {
  // Implementation
}
```

**Правила:**
- Используйте TypeScript с строгими типами
- Избегайте `any`, предпочитайте `unknown`
- camelCase для переменных, PascalCase для классов
- Функциональное программирование где возможно

### Python

```python
# ✅ Good
def classify_document(file_path: str) -> ClassificationResult:
    """Classify a document."""
    pass

# ❌ Bad
def classifyDocument(filePath):
    pass
```

**Правила:**
- PEP 8 style guide
- Type hints для всех функций
- Docstrings для публичных функций
- snake_case для всего

## Commit Messages

Формат: `<type>(<scope>): <subject>`

### Types

- `feat` - новая функциональность
- `fix` - исправление бага
- `docs` - изменения в документации
- `style` - форматирование
- `refactor` - рефакторинг
- `test` - добавление тестов
- `chore` - обновление зависимостей

### Примеры

```
feat(document-intelligence): add OCR support for handwriting
fix(api-gateway): resolve CORS issue
docs(readme): update installation instructions
refactor(rag): optimize vector search
test(workflow): add unit tests for orchestrator
chore(deps): update NestJS to v10.3
```

## Тестирование

### Unit Tests

```typescript
describe('DocumentService', () => {
  it('should create document', async () => {
    const doc = await service.create({ title: 'Test' });
    expect(doc).toBeDefined();
  });
});
```

Запуск:
```bash
npm test                # Все тесты
npm test -- --watch     # Watch mode
npm test -- --coverage  # Coverage
```

### Integration Tests

```typescript
describe('Documents API', () => {
  it('POST /documents should create', async () => {
    return request(app)
      .post('/documents')
      .send({ title: 'Test' })
      .expect(201);
  });
});
```

### E2E Tests

```typescript
test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name=username]', 'admin');
  await page.fill('[name=password]', 'admin');
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/dashboard');
});
```

## Документация

### JSDoc для TypeScript

```typescript
/**
 * Classify a document by its content
 * @param content - Document content
 * @returns Classification result
 * @example
 * const result = await classifyDocument('Contract text...');
 */
async function classifyDocument(content: string): Promise<Classification> {
  // Implementation
}
```

### Docstrings для Python

```python
def classify_document(content: str) -> Classification:
    """
    Classify a document by its content.

    Args:
        content: Document text content

    Returns:
        Classification result with confidence score

    Example:
        >>> result = classify_document("Contract text...")
        >>> print(result.type)
        'contract'
    """
    pass
```

### README для модулей

Каждый новый модуль должен иметь README.md с:
- Описанием назначения
- API endpoints (если есть)
- Примерами использования
- Конфигурацией

## Code Review

Все PR проходят code review. Reviewer проверяет:

- ✅ Логику и корректность кода
- ✅ Производительность
- ✅ Безопасность
- ✅ Тесты
- ✅ Документацию
- ✅ Code style

## Приоритеты

### High Priority
- Критические баги
- Проблемы безопасности
- Проблемы производительности

### Medium Priority
- Новые features из roadmap
- Улучшение UX
- Рефакторинг

### Low Priority
- Мелкие баги
- Улучшения документации
- Code style fixes

## Лицензия

Контрибутя в проект, вы соглашаетесь, что ваш код будет лицензирован под той же лицензией, что и проект.

## Вопросы?

- Создайте Issue с тегом `question`
- Напишите в Telegram: @ai-sed-dev
- Email: dev@ai-sed.kg

## Благодарности

Спасибо всем контрибьюторам! 🎉

---

**Happy Coding!** 🚀
