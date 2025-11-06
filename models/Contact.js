const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'İsim alanı zorunludur'],
    trim: true
  },
  company: {
    type: String,
    required: [true, 'Şirket alanı zorunludur']
  },
  email: {
    type: String,
    required: [true, 'E-posta alanı zorunludur'],
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Geçerli bir e-posta adresi giriniz'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Telefon alanı zorunludur']
  },
  position: {
    type: String,
    required: false
  },
  industry: {
    type: String,
    required: false
  },
  status: {
    type: String,
    enum: ['lead', 'prospect', 'active', 'inactive'],
    default: 'lead'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  source: {
    type: String,
    enum: ['website', 'referral', 'social', 'email', 'phone', 'other'],
    default: 'other'
  },
  notes: {
    type: String,
    default: ''
  },
  tags: [{
    type: String
  }],
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  lastContactDate: {
    type: Date,
    default: Date.now
  },
  nextFollowUp: {
    type: Date,
    required: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contact', ContactSchema);