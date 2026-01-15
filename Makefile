.PHONY: help install dev build test clean docker-up docker-down k8s-deploy

help: ## Показать справку
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

install: ## Установить зависимости
	npm install

dev: ## Запустить в dev режиме
	npm run dev

build: ## Собрать все сервисы
	npm run build

test: ## Запустить тесты
	npm run test

lint: ## Проверить код
	npm run lint

clean: ## Очистить кэши и build файлы
	npm run clean
	find . -name "node_modules" -type d -prune -exec rm -rf '{}' +
	find . -name "dist" -type d -prune -exec rm -rf '{}' +

docker-up: ## Запустить Docker Compose
	docker-compose up -d

docker-down: ## Остановить Docker Compose
	docker-compose down

docker-logs: ## Просмотреть логи Docker
	docker-compose logs -f

docker-build: ## Собрать Docker образы
	docker-compose build

docker-clean: ## Очистить Docker
	docker-compose down -v
	docker system prune -af

k8s-deploy: ## Развернуть в Kubernetes
	kubectl apply -f infrastructure/k8s/base/

k8s-delete: ## Удалить из Kubernetes
	kubectl delete -f infrastructure/k8s/base/

k8s-status: ## Статус pods в Kubernetes
	kubectl get pods -n ai-sed

k8s-logs: ## Логи из Kubernetes
	kubectl logs -f -n ai-sed -l app=api-gateway

db-migrate: ## Запустить миграции БД
	@echo "TODO: Implement database migrations"

db-seed: ## Заполнить БД тестовыми данными
	@echo "TODO: Implement database seeding"
