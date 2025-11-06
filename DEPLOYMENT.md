# Deployment Guide / Dağıtım Kılavuzu

## Production Deployment / Üretim Dağıtımı

### Using Docker / Docker Kullanımı

The easiest way to deploy the Business Development Platform is using Docker Compose.

İş Geliştirme Platformu'nu dağıtmanın en kolay yolu Docker Compose kullanmaktır.

#### Prerequisites / Ön Koşullar

- Docker and Docker Compose installed
- At least 2GB RAM available
- Port 3000, 5000, and 27017 available

#### Quick Start / Hızlı Başlangıç

```bash
# Clone the repository / Depoyu klonlayın
git clone <repository-url>
cd is-gelistirme-platform

# Start all services / Tüm servisleri başlatın
docker-compose up -d

# Check status / Durumu kontrol edin
docker-compose ps

# View logs / Logları görüntüleyin
docker-compose logs -f
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

#### Environment Variables / Ortam Değişkenleri

Before deploying, update the environment variables in `docker-compose.yml`:

Dağıtımdan önce, `docker-compose.yml` dosyasındaki ortam değişkenlerini güncelleyin:

```yaml
environment:
  JWT_SECRET: your-super-secret-jwt-key-change-this-in-production
  MONGODB_URI: mongodb://admin:password123@mongodb:27017/is-gelistirme?authSource=admin
```

### Manual Deployment / Manuel Dağıtım

#### Backend / Arka Uç

```bash
# Install dependencies / Bağımlılıkları yükleyin
npm install

# Create environment file / Ortam dosyası oluşturun
cp .env.example .env

# Edit .env file with production settings / .env dosyasını üretim ayarlarıyla düzenleyin
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-production-db-url
JWT_SECRET=your-production-secret

# Build frontend / Frontend'i derleyin
npm run build

# Start the server / Sunucuyu başlatın
npm start
```

Use a process manager like PM2 for production:

Üretim için PM2 gibi bir süreç yöneticisi kullanın:

```bash
# Install PM2 / PM2 kurun
npm install -g pm2

# Start the application with PM2 / Uygulamayı PM2 ile başlatın
pm2 start server.js --name "is-gelistirme-api"

# Save PM2 configuration / PM2 yapılandırmasını kaydedin
pm2 save
pm2 startup
```

#### Frontend / Ön Uç

```bash
cd client

# Install dependencies / Bağımlılıkları yükleyin
npm install

# Create production build / Üretim derlemesi oluşturun
npm run build

# Serve with nginx or any web server / Nginx veya herhangi bir web sunucusu ile sunun
```

### Nginx Configuration / Nginx Yapılandırması

Example Nginx configuration for serving the React app and proxying API requests:

React uygulamasını sunmak ve API isteklerini yönlendirmek için örnek Nginx yapılandırması:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # Frontend / Ön Uç
    location / {
        root /path/to/client/build;
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API / Arka Uç API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Database Setup / Veritabanı Kurulumu

#### MongoDB

For production, use MongoDB Atlas or set up a secure MongoDB instance:

Üretim için MongoDB Atlas kullanın veya güvenli bir MongoDB örneği kurun:

```bash
# Create database user / Veritabanı kullanıcısı oluşturun
use is-gelistirme
db.createUser({
  user: "appuser",
  pwd: "securepassword",
  roles: [{ role: "readWrite", db: "is-gelistirme" }]
})

# Seed initial data / Başlangıç verilerini yükleyin
npm run seed
```

### SSL/HTTPS Setup / SSL/HTTPS Kurulumu

#### Using Let's Encrypt / Let's Encrypt Kullanımı

```bash
# Install Certbot / Certbot kurun
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate / SSL sertifikası alın
sudo certbot --nginx -d your-domain.com

# Auto-renewal / Otomatik yenileme
sudo crontab -e
# Add this line: / Bu satırı ekleyin:
0 12 * * * /usr/bin/certbot renew --quiet
```

### Monitoring and Logging / İzleme ve Günlük Kaydı

#### Application Monitoring / Uygulama İzleme

Use tools like:
- PM2 Monitoring
- Winston for logging
- New Relic or DataDog for APM

#### Log Management / Günlük Yönetimi

```bash
# View PM2 logs / PM2 loglarını görüntüle
pm2 logs

# Set up log rotation / Günlük döndürmeyi ayarla
pm2 install pm2-logrotate
```

### Backup Strategy / Yedekleme Stratejisi

#### Database Backup / Veritabanı Yedeklemesi

```bash
# Create backup script / Yedekleme komut dosyası oluşturun
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="mongodb://user:pass@host:port/db" --out=/backups/mongodb_$DATE

# Compress backup / Yedeklemeyi sıkıştırın
tar -czf /backups/mongodb_$DATE.tar.gz /backups/mongodb_$DATE
rm -rf /backups/mongodb_$DATE

# Set up cron job / Cron işi ayarlayın
0 2 * * * /path/to/backup-script.sh
```

### Security Considerations / Güvenlik Hususları

1. **Environment Variables**: Never commit .env files to version control
2. **Database Security**: Use strong passwords and authentication
3. **API Security**: Implement rate limiting and input validation
4. **HTTPS**: Always use SSL in production
5. **Regular Updates**: Keep dependencies updated
6. **Firewall**: Configure proper firewall rules

### Troubleshooting / Sorun Giderme

#### Common Issues / Yaygın Sorunlar

1. **Port Conflicts**: Ensure ports 3000, 5000, 27017 are available
2. **Database Connection**: Check MongoDB URI and credentials
3. **Build Failures**: Clear node_modules and reinstall
4. **Permission Issues**: Check file and directory permissions

#### Health Checks / Sağlık Kontrolleri

```bash
# Check API health / API sağlığını kontrol et
curl http://localhost:5000/api/health

# Check database connection / Veritabanı bağlantısını kontrol et
node -e "require('./server.js').mongoose.connection.readyState"
```

For additional support, refer to the documentation or create an issue in the repository.

Ek destek için dokümantasyona başvurun veya depoda bir sorun oluşturun.