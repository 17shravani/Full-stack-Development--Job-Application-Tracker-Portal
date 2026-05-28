const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please provide a task title'],
    trim: true,
  },
  dueAt: {
    type: Date,
    required: [true, 'Please provide a due date'],
  },
  done: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Task', taskSchema);
