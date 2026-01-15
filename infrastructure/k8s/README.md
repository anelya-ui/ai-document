# Kubernetes Infrastructure

Конфигурация для развертывания AI-СЭД в Kubernetes.

## Структура

```
k8s/
├── base/                    # Базовая конфигурация
│   ├── namespace.yaml
│   ├── *-deployment.yaml   # Deployments для всех сервисов
│   ├── postgres-statefulset.yaml
│   ├── redis-deployment.yaml
│   └── ingress.yaml
└── overlays/               # Overlay конфигурации
    ├── development/        # Для dev окружения
    └── production/         # Для prod окружения
```

## Требования

- Kubernetes 1.24+
- kubectl
- Helm (для некоторых зависимостей)
- GPU Node Pool (для AI Engine)

## Развертывание

### 1. Создание namespace

```bash
kubectl apply -f base/namespace.yaml
```

### 2. Развертывание базы данных

```bash
kubectl apply -f base/postgres-statefulset.yaml
kubectl apply -f base/redis-deployment.yaml
```

### 3. Развертывание сервисов

```bash
# API Gateway
kubectl apply -f base/api-gateway-deployment.yaml

# Document Intelligence
kubectl apply -f base/document-intelligence-deployment.yaml

# AI Engine (требует GPU nodes)
kubectl apply -f base/ai-engine-deployment.yaml

# Другие сервисы...
```

### 4. Настройка Ingress

```bash
# Установка NGINX Ingress Controller
helm install nginx-ingress ingress-nginx/ingress-nginx

# Установка Cert Manager для SSL
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

# Применение Ingress
kubectl apply -f base/ingress.yaml
```

## GPU Support

Для AI Engine требуются GPU nodes. Установите NVIDIA device plugin:

```bash
kubectl create -f https://raw.githubusercontent.com/NVIDIA/k8s-device-plugin/v0.14.0/nvidia-device-plugin.yml
```

Добавьте label к GPU nodes:

```bash
kubectl label nodes <node-name> gpu=true
```

## Мониторинг

```bash
# Просмотр статуса pods
kubectl get pods -n ai-sed

# Логи сервиса
kubectl logs -f deployment/api-gateway -n ai-sed

# Описание pod
kubectl describe pod <pod-name> -n ai-sed
```

## Масштабирование

```bash
# Масштабирование API Gateway
kubectl scale deployment api-gateway --replicas=5 -n ai-sed

# Автомасштабирование
kubectl autoscale deployment api-gateway --min=3 --max=10 --cpu-percent=70 -n ai-sed
```

## Secrets Management

Для production используйте внешний секрет-менеджер:

- Kubernetes Secrets (базовый)
- HashiCorp Vault
- AWS Secrets Manager
- Azure Key Vault

## Резервное копирование

```bash
# Backup PostgreSQL
kubectl exec -n ai-sed postgres-0 -- pg_dump -U ai_sed_user ai_sed > backup.sql

# Restore
kubectl exec -i -n ai-sed postgres-0 -- psql -U ai_sed_user ai_sed < backup.sql
```

## Production Checklist

- [ ] Настроить SSL сертификаты
- [ ] Изменить пароли в secrets
- [ ] Настроить мониторинг (Prometheus + Grafana)
- [ ] Настроить логирование (ELK/Loki)
- [ ] Настроить автомасштабирование
- [ ] Настроить backup стратегию
- [ ] Настроить resource limits
- [ ] Настроить network policies
- [ ] Настроить pod security policies
