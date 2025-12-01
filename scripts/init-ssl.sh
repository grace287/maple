#!/bin/bash
# ==============================================
# Maple - SSL Certificate Initialization Script
# Let's Encrypt + Certbot
# ==============================================

set -e

# Load environment variables
if [ -f .env ]; then
    export $(cat .env | grep -v '#' | xargs)
fi

DOMAIN=${DOMAIN:-maple.example.com}
EMAIL=${EMAIL:-admin@example.com}

echo "🍁 Maple SSL Setup"
echo "Domain: $DOMAIN"
echo "Email: $EMAIL"
echo ""

# Create directories
mkdir -p ./infra/certbot/conf
mkdir -p ./infra/certbot/www

# Check if certificates already exist
if [ -d "./infra/certbot/conf/live/$DOMAIN" ]; then
    echo "⚠️  Certificates already exist for $DOMAIN"
    read -p "Do you want to renew? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Skipping certificate generation."
        exit 0
    fi
fi

# Generate dummy certificates first (for nginx to start)
echo "📜 Generating dummy certificates..."
openssl req -x509 -nodes -newkey rsa:4096 -days 1 \
    -keyout ./infra/certbot/conf/privkey.pem \
    -out ./infra/certbot/conf/fullchain.pem \
    -subj "/CN=$DOMAIN"

# Create required directory structure
mkdir -p ./infra/certbot/conf/live/$DOMAIN
mv ./infra/certbot/conf/privkey.pem ./infra/certbot/conf/live/$DOMAIN/
mv ./infra/certbot/conf/fullchain.pem ./infra/certbot/conf/live/$DOMAIN/

echo "✅ Dummy certificates created."
echo ""

# Start nginx with dummy certs
echo "🚀 Starting nginx..."
docker compose up -d nginx

# Wait for nginx to be ready
sleep 5

# Request real certificates
echo "📜 Requesting Let's Encrypt certificates..."
docker compose run --rm certbot certonly \
    --webroot \
    --webroot-path=/var/www/certbot \
    --email $EMAIL \
    --agree-tos \
    --no-eff-email \
    -d $DOMAIN \
    -d www.$DOMAIN

# Reload nginx with real certificates
echo "🔄 Reloading nginx..."
docker compose exec nginx nginx -s reload

echo ""
echo "✅ SSL certificates installed successfully!"
echo "🌐 Your site is now available at https://$DOMAIN"
echo ""
echo "💡 Tip: Certificates will auto-renew via the certbot container."
