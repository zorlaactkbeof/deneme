# İş Geliştirme Platformu / Business Development Platform

Modern bir iş geliştirme yönetim platformu. / A modern business development management platform.

## Özellikler / Features

- **Müşteri İlişkileri Yönetimi (CRM)** / Customer Relationship Management
- **Proje Yönetimi** / Project Management
- **Görev Takibi** / Task Tracking
- **Raporlama ve Analitik** / Reporting and Analytics
- **Ekip İşbirliği** / Team Collaboration
- **Belge Yönetimi** / Document Management

## Kurulum / Installation

### Gereksinimler / Prerequisites
- Node.js 16+
- MongoDB
- npm veya yarn

### Adımlar / Steps

1. Depoyu klonlayın / Clone the repository
```bash
git clone <repository-url>
cd is-gelistirme-platform
```

2. Bağımlılıkları yükleyin / Install dependencies
```bash
npm run install-all
```

3. Ortam değişkenlerini yapılandırın / Configure environment variables
```bash
cp .env.example .env
# .env dosyasını düzenleyin / Edit the .env file
```

4. MongoDB'yi başlatın / Start MongoDB
```bash
# MongoDB servisinin çalıştığından emin olun
# Ensure MongoDB service is running
```

5. Uygulamayı başlatın / Start the application
```bash
# Geliştirme modu / Development mode
npm run dev

# Veya hem sunucu hem istemci / Or both server and client
npm run server
npm run client
```

## Teknolojiler / Technologies

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Frontend (React)
- React 18
- React Router
- Axios
- Material-UI / Bootstrap
- Chart.js

## API Endpoints

### Authentication
- `POST /api/auth/register` - Kullanıcı kayıt / User registration
- `POST /api/auth/login` - Kullanıcı girişi / User login
- `GET /api/auth/profile` - Profil bilgileri / Profile information

### Contacts
- `GET /api/contacts` - Tüm kontaklar / All contacts
- `POST /api/contacts` - Yeni kontak / New contact
- `PUT /api/contacts/:id` - Kontak güncelle / Update contact
- `DELETE /api/contacts/:id` - Kontak sil / Delete contact

### Projects
- `GET /api/projects` - Tüm projeler / All projects
- `POST /api/projects` - Yeni proje / New project
- `PUT /api/projects/:id` - Proje güncelle / Update project
- `DELETE /api/projects/:id` - Proje sil / Delete project

### Tasks
- `GET /api/tasks` - Tüm görevler / All tasks
- `POST /api/tasks` - Yeni görev / New task
- `PUT /api/tasks/:id` - Görev güncelle / Update task
- `DELETE /api/tasks/:id` - Görev sil / Delete task

## Lisans / License

MIT License