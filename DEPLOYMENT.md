# VPS ga Deploy qilish bo'yicha qo'llanma

## 1. VPS tayyorlash

### Node.js o'rnatish
```bash
# NodeSource repository qo'shish
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# Node.js o'rnatish
sudo apt-get install -y nodejs

# Versiyani tekshirish
node --version
npm --version
```

### PM2 o'rnatish (Process Manager)
```bash
sudo npm install -g pm2
```

### Nginx o'rnatish
```bash
sudo apt update
sudo apt install nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Git o'rnatish
```bash
sudo apt install git
```

## 2. Loyihani serverga yuklash

### Git orqali
```bash
# Loyihani clone qilish
cd /var/www
sudo git clone <your-repo-url> javohir-portfolio
cd javohir-portfolio

# Dependencies o'rnatish
sudo npm ci --only=production

# Build qilish
sudo npm run build
```

### Manual yuklash (rsync)
```bash
# Local kompyuterdan
rsync -avz --exclude 'node_modules' --exclude '.git' \
  ./ root@your_server_ip:/var/www/javohir-portfolio/
```

## 3. Environment variables sozlash

```bash
# Production .env faylini nusxalash
cd /var/www/javohir-portfolio
sudo cp .env.production .env

# .env faylini tahrirlash
sudo nano .env
```

## 4. PM2 bilan ishga tushirish

```bash
cd /var/www/javohir-portfolio

# PM2 bilan ishga tushirish
sudo pm2 start ecosystem.config.js --env production

# PM2 ni avtomatik ishga tushirish uchun
sudo pm2 startup
sudo pm2 save
```

## 5. Nginx sozlash

```bash
# Nginx konfiguratsiyasini nusxalash
sudo cp nginx.conf /etc/nginx/sites-available/javohir-portfolio

# Symlink yaratish
sudo ln -s /etc/nginx/sites-available/javohir-portfolio /etc/nginx/sites-enabled/

# Default saytni o'chirish
sudo rm /etc/nginx/sites-enabled/default

# Nginx ni qayta ishga tushirish
sudo nginx -t
sudo systemctl reload nginx
```

## 6. SSL sertifikat (Let's Encrypt)

```bash
# Certbot o'rnatish
sudo apt install certbot python3-certbot-nginx

# SSL sertifikat olish
sudo certbot --nginx -d your_domain.com -d www.your_domain.com

# Avtomatik yangilanish
sudo crontab -e
# Quyidagi qatorni qo'shing:
# 0 12 * * * /usr/bin/certbot renew --quiet
```

## 7. Firewall sozlash

```bash
# UFW yoqish
sudo ufw enable

# Kerakli portlarni ochish
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw allow 4000

# Statusni tekshirish
sudo ufw status
```

## 8. Monitoring va Logs

```bash
# PM2 status
sudo pm2 status

# PM2 logs
sudo pm2 logs javohir-portfolio

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 9. Yangilanishlar

```bash
# Git orqali yangilanish
cd /var/www/javohir-portfolio
sudo git pull origin main
sudo npm ci --only=production
sudo npm run build
sudo pm2 restart javohir-portfolio
```

## 10. Backup

```bash
# Database backup (agar local MongoDB bo'lsa)
mongodump --db JavohirHakimov --out /backup/$(date +%Y%m%d)

# Files backup
tar -czf /backup/javohir-portfolio-$(date +%Y%m%d).tar.gz /var/www/javohir-portfolio
```

## Troubleshooting

### Port band bo'lsa
```bash
# Portni kim ishlatayotganini tekshirish
sudo lsof -i :4000
sudo netstat -tulpn | grep :4000
```

### PM2 ishlamasa
```bash
# PM2 ni qayta ishga tushirish
sudo pm2 kill
sudo pm2 start ecosystem.config.js --env production
```

### Nginx xatolari
```bash
# Nginx konfiguratsiyasini tekshirish
sudo nginx -t

# Nginx ni qayta ishga tushirish
sudo systemctl restart nginx
```