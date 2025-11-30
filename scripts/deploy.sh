#!/bin/bash
# ==============================================
# Maple Production Deployment Script
# ==============================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🍁 Maple Deployment Script${NC}"
echo "======================================"

# Check if .env file exists
if [ ! -f .env ]; then
    echo -e "${RED}❌ .env file not found!${NC}"
    echo "Copy .env.production.example to .env and fill in the values"
    exit 1
fi

# Load environment variables
source .env

# Check required variables
REQUIRED_VARS=("DATABASE_URL" "SUPABASE_JWT_SECRET")
for var in "${REQUIRED_VARS[@]}"; do
    if [ -z "${!var}" ]; then
        echo -e "${RED}❌ Required variable $var is not set${NC}"
        exit 1
    fi
done

echo -e "${GREEN}✅ Environment variables loaded${NC}"

# Parse command
COMMAND=${1:-"deploy"}

case $COMMAND in
    "build")
        echo -e "${YELLOW}🔨 Building Docker images...${NC}"
        docker-compose -f docker-compose.prod.yml build
        ;;
    
    "deploy")
        echo -e "${YELLOW}🚀 Deploying Maple...${NC}"
        
        # Pull latest images
        docker-compose -f docker-compose.prod.yml pull || true
        
        # Start services
        docker-compose -f docker-compose.prod.yml up -d
        
        echo -e "${GREEN}✅ Deployment complete!${NC}"
        echo ""
        echo "Services running:"
        docker-compose -f docker-compose.prod.yml ps
        ;;
    
    "stop")
        echo -e "${YELLOW}⏹ Stopping Maple...${NC}"
        docker-compose -f docker-compose.prod.yml down
        echo -e "${GREEN}✅ Services stopped${NC}"
        ;;
    
    "logs")
        SERVICE=${2:-""}
        docker-compose -f docker-compose.prod.yml logs -f $SERVICE
        ;;
    
    "restart")
        SERVICE=${2:-""}
        echo -e "${YELLOW}🔄 Restarting ${SERVICE:-all services}...${NC}"
        docker-compose -f docker-compose.prod.yml restart $SERVICE
        ;;
    
    "status")
        echo -e "${YELLOW}📊 Service Status:${NC}"
        docker-compose -f docker-compose.prod.yml ps
        echo ""
        echo -e "${YELLOW}📊 Resource Usage:${NC}"
        docker stats --no-stream $(docker-compose -f docker-compose.prod.yml ps -q)
        ;;
    
    "migrate")
        echo -e "${YELLOW}🗃 Running database migrations...${NC}"
        docker-compose -f docker-compose.prod.yml exec backend alembic upgrade head
        echo -e "${GREEN}✅ Migrations complete${NC}"
        ;;
    
    "backup")
        BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"
        echo -e "${YELLOW}💾 Creating database backup: $BACKUP_FILE${NC}"
        docker-compose -f docker-compose.prod.yml exec -T postgres \
            pg_dump -U ${POSTGRES_USER:-maple} ${POSTGRES_DB:-maple} > "./backups/$BACKUP_FILE"
        echo -e "${GREEN}✅ Backup created: ./backups/$BACKUP_FILE${NC}"
        ;;
    
    "ssl")
        echo -e "${YELLOW}🔐 Generating SSL certificates...${NC}"
        ./scripts/generate-ssl.sh ${DOMAIN:-localhost}
        ;;
    
    "help")
        echo "Usage: ./scripts/deploy.sh [command] [options]"
        echo ""
        echo "Commands:"
        echo "  build      Build Docker images locally"
        echo "  deploy     Deploy services (default)"
        echo "  stop       Stop all services"
        echo "  logs       View logs (optional: service name)"
        echo "  restart    Restart services (optional: service name)"
        echo "  status     Show service status"
        echo "  migrate    Run database migrations"
        echo "  backup     Create database backup"
        echo "  ssl        Generate SSL certificates"
        echo "  help       Show this help message"
        ;;
    
    *)
        echo -e "${RED}Unknown command: $COMMAND${NC}"
        echo "Run './scripts/deploy.sh help' for usage"
        exit 1
        ;;
esac
