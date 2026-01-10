const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    default: 'General'
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Index for faster queries
todoSchema.index({ category: 1 });
todoSchema.index({ completed: 1 });
todoSchema.index({ completedAt: 1 });
todoSchema.index({ createdAt: 1 });

module.exports = mongoose.model('Todo', todoSchema);

