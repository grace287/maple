#!/bin/bash
# ==============================================
# SSL Certificate Generation Script
# ==============================================
# This script generates self-signed SSL certificates for local development
# For production, use Let's Encrypt with certbot
# ==============================================

set -e

DOMAIN=${1:-localhost}
SSL_DIR="./nginx/ssl"

echo "🔐 Generating SSL certificates for: $DOMAIN"

# Create SSL directory
mkdir -p "$SSL_DIR"

# Generate private key
openssl genrsa -out "$SSL_DIR/privkey.pem" 2048

# Generate CSR
openssl req -new -key "$SSL_DIR/privkey.pem" -out "$SSL_DIR/csr.pem" \
    -subj "/C=KR/ST=Seoul/L=Seoul/O=Maple/OU=Development/CN=$DOMAIN"

# Generate self-signed certificate
openssl x509 -req -days 365 -in "$SSL_DIR/csr.pem" \
    -signkey "$SSL_DIR/privkey.pem" -out "$SSL_DIR/fullchain.pem"

# Clean up CSR
rm "$SSL_DIR/csr.pem"

# Set permissions
chmod 600 "$SSL_DIR/privkey.pem"
chmod 644 "$SSL_DIR/fullchain.pem"

echo "✅ SSL certificates generated successfully!"
echo "   📁 Private Key: $SSL_DIR/privkey.pem"
echo "   📁 Certificate: $SSL_DIR/fullchain.pem"
echo ""
echo "⚠️  For production, use Let's Encrypt:"
echo "   certbot certonly --webroot -w /var/www/certbot -d $DOMAIN"
