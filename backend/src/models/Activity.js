const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
    unique: true,
    match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format']
  },
  count: {
    type: Number,
    default: 0,
    min: 0
  },
  codingHours: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

// Index for faster queries
activitySchema.index({ date: -1 });

module.exports = mongoose.model('Activity', activitySchema);

