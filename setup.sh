#!/bin/bash

# İş Geliştirme Platformu Kurulum Scripti
# Business Development Platform Setup Script

echo "🚀 İş Geliştirme Platformu Kurulum Başlatılıyor..."
echo "🚀 Business Development Platform Setup Starting..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js kurulu değil. Lütfen Node.js kurun."
    echo "❌ Node.js is not installed. Please install Node.js."
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB kurulu değil. Docker ile kurulum önerilir."
    echo "⚠️  MongoDB is not installed. Docker installation is recommended."
fi

# Install backend dependencies
echo "📦 Backend bağımlılıkları yükleniyor..."
echo "📦 Installing backend dependencies..."
npm install

# Install frontend dependencies
echo "📦 Frontend bağımlılıkları yükleniyor..."
echo "📦 Installing frontend dependencies..."
cd client && npm install && cd ..

# Create environment file
if [ ! -f .env ]; then
    echo "📝 .env dosyası oluşturuluyor..."
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env dosyası oluşturuldu. Lütfen ayarları güncelleyin."
    echo "✅ .env file created. Please update the settings."
fi

# Create uploads directory
mkdir -p uploads

echo ""
echo "✅ Kurulum tamamlandı!"
echo "✅ Setup completed!"
echo ""
echo "📋 Sonraki adımlar / Next steps:"
echo "1. .env dosyasını düzenleyin / Edit .env file"
echo "2. MongoDB'yi başlatın / Start MongoDB"
echo "3. Veritabanını seed edin / Seed the database:"
echo "   npm run seed"
echo "4. Uygulamayı başlatın / Start the application:"
echo "   npm run dev"
echo ""
echo "🌐 Uygulama Adresleri / Application URLs:"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo ""
echo "🔑 Varsayılan Giriş Bilgileri / Default Login:"
echo "Email: admin@isgelistirme.com"
echo "Password: admin123"
echo ""
echo "🐳 Docker ile çalıştırmak için / To run with Docker:"
echo "docker-compose up -d"