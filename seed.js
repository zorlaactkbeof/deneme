const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Contact = require('./models/Contact');
const Project = require('./models/Project');
const Task = require('./models/Task');
require('dotenv').config();

// Sample data
const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@isgelistirme.com',
    password: 'admin123',
    role: 'admin',
    department: 'Yönetim',
    phone: '+90 555 000 0001'
  },
  {
    name: 'Ahmet Yılmaz',
    email: 'ahmet@isgelistirme.com',
    password: 'user123',
    role: 'manager',
    department: 'Satış',
    phone: '+90 555 000 0002'
  },
  {
    name: 'Ayşe Demir',
    email: 'ayse@isgelistirme.com',
    password: 'user123',
    role: 'user',
    department: 'Pazarlama',
    phone: '+90 555 000 0003'
  }
];

const sampleContacts = [
  {
    name: 'Mehmet Kaya',
    company: 'Tech Solutions A.Ş.',
    email: 'mehmet@techsolutions.com',
    phone: '+90 212 555 0101',
    position: 'CEO',
    industry: 'Teknoloji',
    status: 'lead',
    priority: 'high',
    source: 'website',
    notes: 'Yazılım çözümleri için potansiyel müşteri'
  },
  {
    name: 'Zeynep Öztürk',
    company: 'Digital Marketing Ltd.',
    email: 'zeynep@digitalmarketing.com',
    phone: '+90 216 555 0202',
    position: 'Pazarlama Müdürü',
    industry: 'Pazarlama',
    status: 'prospect',
    priority: 'medium',
    source: 'referral',
    notes: 'Dijital pazarlama otomasyonu ilgileniyor'
  },
  {
    name: 'Can Arslan',
    company: 'E-Commerce Plus',
    email: 'can@ecommerceplus.com',
    phone: '+90 232 555 0303',
    position: 'CTO',
    industry: 'E-Ticaret',
    status: 'active',
    priority: 'high',
    source: 'email',
    notes: 'Mevcut müşteri - yeni proje görüşmeleri devam ediyor'
  }
];

const sampleProjects = [
  {
    name: 'CRM Sistemi Geliştirme',
    description: 'Müşteri ilişkileri yönetim sistemi için özel yazılım çözümü',
    status: 'in-progress',
    priority: 'high',
    budget: 150000,
    currency: 'TRY',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-06-30'),
    progress: 65,
    milestones: [
      {
        name: 'Analiz ve Tasarım',
        description: 'İhtiyaç analizi ve sistem tasarımı',
        dueDate: new Date('2024-02-28'),
        status: 'completed',
        completedDate: new Date('2024-02-25')
      },
      {
        name: 'Geliştirme',
        description: 'Core modüllerin geliştirilmesi',
        dueDate: new Date('2024-05-15'),
        status: 'in-progress'
      }
    ]
  },
  {
    name: 'Web Sitesi Yenileme',
    description: 'Kurumsal web sitesinin modernizasyonu',
    status: 'planning',
    priority: 'medium',
    budget: 75000,
    currency: 'TRY',
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-04-30'),
    progress: 10,
    milestones: [
      {
        name: 'Tasarım',
        description: 'UI/UX tasarım çalışmaları',
        dueDate: new Date('2024-03-15'),
        status: 'pending'
      }
    ]
  }
];

const sampleTasks = [
  {
    title: 'Veritabanı tasarımı',
    description: 'CRM sistemi için veritabanı şemasının oluşturulması',
    category: 'development',
    status: 'completed',
    priority: 'high',
    estimatedHours: 40,
    actualHours: 35,
    dueDate: new Date('2024-02-20')
  },
  {
    title: 'Kullanıcı arayüzü geliştirme',
    description: 'CRM ana panel arayüzünün geliştirilmesi',
    category: 'development',
    status: 'in-progress',
    priority: 'high',
    estimatedHours: 60,
    actualHours: 25,
    dueDate: new Date('2024-04-15')
  },
  {
    title: 'Müşteri toplantısı',
    description: 'Proje takibi için müşteri ile haftalık toplantı',
    category: 'sales',
    status: 'todo',
    priority: 'medium',
    estimatedHours: 2,
    dueDate: new Date('2024-02-10')
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/is-gelistirme');
    console.log('MongoDB bağlantısı başarılı');

    // Clear existing data
    await User.deleteMany({});
    await Contact.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    console.log('Mevcut veriler temizlendi');

    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }
    console.log(`${createdUsers.length} kullanıcı oluşturuldu`);

    // Create contacts
    const createdContacts = [];
    for (const contactData of sampleContacts) {
      contactData.createdBy = createdUsers[0]._id;
      contactData.assignedTo = createdUsers[1]._id;
      const contact = new Contact(contactData);
      await contact.save();
      createdContacts.push(contact);
    }
    console.log(`${createdContacts.length} kontak oluşturuldu`);

    // Create projects
    const createdProjects = [];
    for (const projectData of sampleProjects) {
      projectData.client = createdContacts[0]._id;
      projectData.createdBy = createdUsers[0]._id;
      projectData.team = [
        { user: createdUsers[1]._id, role: 'project-manager' },
        { user: createdUsers[2]._id, role: 'developer' }
      ];
      const project = new Project(projectData);
      await project.save();
      createdProjects.push(project);
    }
    console.log(`${createdProjects.length} proje oluşturuldu`);

    // Create tasks
    const createdTasks = [];
    for (const taskData of sampleTasks) {
      taskData.project = createdProjects[0]._id;
      taskData.assignedTo = createdUsers[2]._id;
      taskData.createdBy = createdUsers[1]._id;
      const task = new Task(taskData);
      await task.save();
      createdTasks.push(task);
    }
    console.log(`${createdTasks.length} görev oluşturuldu`);

    console.log('\n=== Örnek Veriler Başarıyla Yüklendi ===');
    console.log('\nGiriş Bilgileri:');
    console.log('Admin: admin@isgelistirme.com / admin123');
    console.log('Manager: ahmet@isgelistirme.com / user123');
    console.log('User: ayse@isgelistirme.com / user123');

  } catch (error) {
    console.error('Veri yükleme hatası:', error);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB bağlantısı kapatıldı');
  }
}

// Run the seed function
seedDatabase();