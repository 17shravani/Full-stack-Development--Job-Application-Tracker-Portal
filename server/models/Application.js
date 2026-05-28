const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
  },
  companyName: {
    type: String,
    trim: true,
  },
  roleTitle: {
    type: String,
    required: [true, 'Please provide a role title'],
    trim: true,
  },
  location: {
    type: String,
    trim: true,
  },
  source: {
    type: String,
    enum: ['LinkedIn', 'Indeed', 'Company Portal', 'Referral', 'Other'],
    default: 'Other',
  },
  url: {
    type: String,
    trim: true,
  },
  salaryNote: {
    type: String,
    trim: true,
  },
  stage: {
    type: String,
    enum: ['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECT', 'ACCEPTED', 'WITHDRAWN'],
    default: 'SAVED',
  },
  statusNote: {
    type: String,
    trim: true,
  },
  jdText: {
    type: String,
    trim: true,
  },
  skills: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt timestamp before saving
applicationSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Application', applicationSchema);
