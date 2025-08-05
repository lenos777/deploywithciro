#!/bin/bash

# VPS ga deploy qilish scripti
# SERVER_IP ni o'zingizning VPS IP manzili bilan almashtiring

SERVER_IP="45.92.173.33"
SERVER_USER="root"
APP_NAME="javohir-portfolio"
REMOTE_DIR="/var/www/$APP_NAME"

echo "🚀 Starting deployment to VPS..."

# Serverga ulanishni tekshirish
echo "� Teisting connection to server..."
if ! ssh -o ConnectTimeout=10 $SERVER_USER@$SERVER_IP "echo 'Connection successful'"; then
    echo "❌ Cannot connect to server. Please check:"
    echo "   - Server IP address: $SERVER_IP"
    echo "   - SSH key is set up"
    echo "   - Server is running"
    exit 1
fi

# 1. Loyihani build qilish
echo "📦 Building the project..."
if ! npm run build; then
    echo "❌ Build failed!"
    exit 1
fi

# 2. Environment faylini tekshirish
if [ ! -f ".env.production" ]; then
    echo "⚠️  .env.production file not found. Creating template..."
    cat > .env.production << 'EOL'
NODE_ENV=production
PORT=4000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EOL
    echo "📝 Please edit .env.production with your actual values and run deploy again"
    exit 1
fi

# 3. Fayllarni serverga yuklash
echo "📤 Uploading files to server..."
rsync -avz --progress \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude 'logs' \
  --exclude '.env' \
  ./ $SERVER_USER@$SERVER_IP:$REMOTE_DIR/

# 4. .env.production ni .env sifatida nusxalash
echo "📝 Setting up environment variables..."
scp .env.production $SERVER_USER@$SERVER_IP:$REMOTE_DIR/.env

# 5. Serverda dependencies o'rnatish va ishga tushirish
echo "🔧 Installing dependencies and starting app on server..."
ssh $SERVER_USER@$SERVER_IP << EOF
cd $REMOTE_DIR

# Dependencies o'rnatish
echo "📦 Installing dependencies..."
npm ci --only=production

# Uploads papkasini yaratish
mkdir -p public/uploads
chmod 755 public/uploads

# Logs papkasini yaratish
mkdir -p logs

# PM2 bilan ishga tushirish
echo "🚀 Starting application with PM2..."
pm2 stop $APP_NAME 2>/dev/null || true
pm2 delete $APP_NAME 2>/dev/null || true
pm2 start ecosystem.config.js --env production
pm2 save

# Status ko'rsatish
echo "📊 Application status:"
pm2 status
pm2 logs $APP_NAME --lines 10
EOF

echo "✅ Deployment completed successfully!"
echo ""
echo "🌐 Your application is running on:"
echo "   - Direct access: http://$SERVER_IP:4000"
echo "   - API endpoint: http://$SERVER_IP:4000/api/ping"
echo ""
echo "📊 To check status: ssh $SERVER_USER@$SERVER_IP 'pm2 status'"
echo "📋 To view logs: ssh $SERVER_USER@$SERVER_IP 'pm2 logs $APP_NAME'"