# 🍁 Maple - Calendar & Subscription Platform

아이돌 · 팬 · 일반 사용자를 위한 캘린더 및 구독 플랫폼

## 🏗 Architecture

```
maple/
├── apps/
│   ├── web/          # Next.js 15 (Web Frontend)
│   ├── mobile/       # Expo (React Native Mobile App)
│   └── backend/      # FastAPI (REST API Server)
├── packages/         # Shared packages (future)
├── infra/
│   └── database/     # Prisma schema
├── nginx/            # Nginx configuration
├── scripts/          # Deployment scripts
└── .github/
    └── workflows/    # CI/CD pipelines
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm 10+
- Python 3.11+
- Docker & Docker Compose
- Supabase CLI (optional, for local development)

### Local Development

```bash
# Install dependencies
pnpm install

# Start Supabase local (optional)
cd infra && supabase start

# Start backend
cd apps/backend
pip install -r requirements.txt
uvicorn app.main:app --reload

# Start web
cd apps/web
pnpm dev

# Start mobile
cd apps/mobile
pnpm start
```

### Docker Development

```bash
# Start all services with Docker
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f
```

## 📚 API Documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🔧 Tech Stack

| Layer | Technology |
|-------|------------|
| Web Frontend | Next.js 15, TypeScript, Tailwind CSS |
| Mobile | Expo, React Native, NativeWind |
| Backend | FastAPI, SQLAlchemy 2.0, Pydantic v2 |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth (JWT) |
| State | Zustand, React Query |
| Infra | Docker, Nginx, GitHub Actions |

## 🗄 Database

### Migration Commands

```bash
cd apps/backend

# Create new migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

### ERD Tables

- `users` - 사용자 정보
- `calendars` - 캘린더 (USER/IDOL/GROUP)
- `calendar_members` - 캘린더 멤버 관계
- `subscriptions` - 구독 정보
- `events` - 일정/이벤트
- `event_comments` - 댓글
- `bookmarks` - 북마크

## 🚢 Deployment

### Production Deployment

```bash
# 1. Copy and configure environment
cp .env.production.example .env
nano .env  # Fill in your values

# 2. Generate SSL certificates (or use Let's Encrypt)
./scripts/generate-ssl.sh your-domain.com

# 3. Deploy
./scripts/deploy.sh deploy

# Other commands
./scripts/deploy.sh status   # Check status
./scripts/deploy.sh logs     # View logs
./scripts/deploy.sh migrate  # Run migrations
./scripts/deploy.sh backup   # Create backup
```

### CI/CD

GitHub Actions workflow automatically:
1. Runs tests on PR
2. Builds Docker images on push to `main`/`dev`
3. Pushes to GitHub Container Registry (GHCR)

## 📱 Mobile App

### Build Commands

```bash
cd apps/mobile

# Development build
pnpm start

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## 🔐 Environment Variables

See `.env.production.example` for all required variables.

Key variables:
- `DATABASE_URL` - PostgreSQL connection string
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_JWT_SECRET` - JWT secret for auth
- `NEXT_PUBLIC_API_URL` - Backend API URL

## 📄 License

MIT License

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request
