# AI Engine (Python FastAPI)

Центральный AI/ML сервис для обработки всех задач, связанных с машинным обучением и языковыми моделями.

## Возможности

- **LLM Integration**: GPT-4, Claude, Llama 3 для генерации текста
- **Embeddings**: Multilingual models для RAG системы
- **Classification**: ML-модели для классификации документов
- **OCR**: Tesseract + кастомные модели для русского языка
- **Summarization**: Генерация саммари документов
- **Named Entity Recognition**: Извлечение сущностей (ИНН, суммы, даты)

## API Endpoints

### Classification
- `POST /api/classification/classify` - Классификация документа
- `POST /api/classification/extract-metadata` - Извлечение метаданных

### Embeddings
- `POST /api/embeddings/create` - Создание embedding
- `POST /api/embeddings/batch` - Batch embeddings

### Generation
- `POST /api/generation/complete` - Генерация текста
- `POST /api/generation/summarize` - Суммаризация

### OCR
- `POST /api/ocr/extract` - Извлечение текста
- `POST /api/ocr/handwriting` - Распознавание рукописного текста

## Запуск

```bash
pip install -r requirements.txt
python src/main.py
```

## GPU Support

Для использования GPU (NVIDIA) добавьте в docker-compose:

```yaml
deploy:
  resources:
    reservations:
      devices:
        - driver: nvidia
          count: 1
          capabilities: [gpu]
```

## Модели

- **Embeddings**: `intfloat/multilingual-e5-large`
- **Classification**: Custom fine-tuned model
- **OCR**: Tesseract + Russian language data
- **LLM**: Подключение к OpenAI API или self-hosted Llama 3
