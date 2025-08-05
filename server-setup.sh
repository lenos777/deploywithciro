#!/bin/bash

# VPS serverini tayyorlash scripti
# Bu scriptni VPS serverda ishga tushiring: bash server-setup.sh

echo "🔧 Setting up VPS server for Node.js deployment..."

# System yangilash
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Node.js o'rnatish (v18)
echo "📦 Installing Node.js v18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# PM2 o'rnatish
echo "📦 Installing PM2..."
npm install -g pm2

# Nginx o'rnatish
echo "📦 Installing Nginx..."
apt install -y nginx

# Git o'rnatish
echo "📦 Installing Git..."
apt install -y git

# Rsync o'rnatish (agar yo'q bo'lsa)
echo "📦 Installing Rsync..."
apt install -y rsync

# Loyiha uchun papkalar yaratish
echo "📁 Creating project directories..."
mkdir -p /var/www/javohir-portfolio
mkdir -p /var/www/javohir-portfolio/logs
mkdir -p /var/www/javohir-portfolio/public/uploads

# Ruxsatlarni sozlash
echo "🔐 Setting up permissions..."
chown -R www-data:www-data /var/www/javohir-portfolio
chmod -R 755 /var/www/javohir-portfolio

# Firewall sozlash
echo "🔥 Setting up firewall..."
ufw --force enable
ufw allow ssh
ufw allow 80
ufw allow 443
ufw allow 4000

# Nginx ni ishga tushirish
echo "🚀 Starting Nginx..."
systemctl start nginx
systemctl enable nginx

# PM2 startup sozlash
echo "🚀 Setting up PM2 startup..."
pm2 startup systemd -u root --hp /root

echo "✅ Server setup completed!"
echo "📋 Next steps:"
echo "1. Copy your project files to /var/www/javohir-portfolio"
echo "2. Create .env file with your environment variables"
echo "3. Run: npm ci --only=production"
echo "4. Run: npm run build"
echo "5. Run: pm2 start ecosystem.config.js --env production"
echo ""
echo "🌐 Your server is ready for deployment!"