# ==============================================
# Maple - Makefile for Common Commands
# ==============================================

.PHONY: help dev prod stop logs status build clean

# Default target
help:
	@echo "🍁 Maple - Available Commands"
	@echo "=============================="
	@echo ""
	@echo "Development:"
	@echo "  make dev          - Start development environment (DB + Redis)"
	@echo "  make dev-full     - Start full dev environment with all services"
	@echo "  make dev-stop     - Stop development environment"
	@echo ""
	@echo "Production:"
	@echo "  make prod         - Start production environment"
	@echo "  make prod-stop    - Stop production environment"
	@echo "  make prod-restart - Restart production"
	@echo ""
	@echo "Database:"
	@echo "  make migrate      - Run database migrations"
	@echo "  make migrate-new  - Create new migration (NAME=migration_name)"
	@echo "  make db-shell     - Open PostgreSQL shell"
	@echo ""
	@echo "Utilities:"
	@echo "  make logs         - View all logs"
	@echo "  make logs-api     - View backend logs"
	@echo "  make logs-web     - View frontend logs"
	@echo "  make status       - Show service status"
	@echo "  make clean        - Remove all containers and volumes"
	@echo "  make ssl-init     - Initialize SSL certificates"

# ==============================================
# Development
# ==============================================
dev:
	@echo "🚀 Starting development environment..."
	docker compose -f docker-compose.dev.yml up -d
	@echo "✅ Dev environment ready!"
	@echo "📊 PostgreSQL: localhost:5432"
	@echo "🔴 Redis: localhost:6379"
	@echo "🖥️  pgAdmin: http://localhost:5050"
	@echo "🔴 Redis Commander: http://localhost:8081"

dev-full:
	@echo "🚀 Starting full development environment..."
	docker compose -f docker-compose.dev.yml up -d
	@echo "Starting backend..."
	cd apps/backend && poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
	@echo "Starting frontend..."
	cd apps/web && pnpm dev &
	@echo "✅ Full dev environment ready!"

dev-stop:
	@echo "🛑 Stopping development environment..."
	docker compose -f docker-compose.dev.yml down
	@echo "✅ Stopped."

# ==============================================
# Production
# ==============================================
prod:
	@echo "🚀 Starting production environment..."
	docker compose up -d --build
	@echo "✅ Production environment ready!"

prod-stop:
	@echo "🛑 Stopping production environment..."
	docker compose down
	@echo "✅ Stopped."

prod-restart:
	@echo "🔄 Restarting production..."
	docker compose restart
	@echo "✅ Restarted."

# ==============================================
# Database
# ==============================================
migrate:
	@echo "📊 Running migrations..."
	docker compose exec backend alembic upgrade head
	@echo "✅ Done."

migrate-new:
	@echo "📝 Creating new migration: $(NAME)"
	docker compose exec backend alembic revision --autogenerate -m "$(NAME)"
	@echo "✅ Migration created."

db-shell:
	@echo "🐘 Opening PostgreSQL shell..."
	docker compose exec postgres psql -U maple -d maple

# ==============================================
# Logs
# ==============================================
logs:
	docker compose logs -f --tail=100

logs-api:
	docker compose logs -f --tail=100 backend

logs-web:
	docker compose logs -f --tail=100 web

logs-nginx:
	docker compose logs -f --tail=100 nginx

# ==============================================
# Status & Info
# ==============================================
status:
	@echo "📊 Service Status:"
	@docker compose ps

# ==============================================
# Cleanup
# ==============================================
clean:
	@echo "🧹 Cleaning up..."
	docker compose down -v --remove-orphans
	docker compose -f docker-compose.dev.yml down -v --remove-orphans
	@echo "✅ Cleaned."

clean-all: clean
	@echo "🗑️  Removing all Docker resources..."
	docker system prune -af
	@echo "✅ All cleaned."

# ==============================================
# SSL
# ==============================================
ssl-init:
	@echo "🔐 Initializing SSL..."
	chmod +x ./scripts/init-ssl.sh
	./scripts/init-ssl.sh

# ==============================================
# Build
# ==============================================
build:
	@echo "🔨 Building all containers..."
	docker compose build

build-no-cache:
	@echo "🔨 Building all containers (no cache)..."
	docker compose build --no-cache
