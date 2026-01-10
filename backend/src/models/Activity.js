const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  date: {
    type: String,
    required: true,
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

// Compound unique index - each user has one activity per date
activitySchema.index({ userId: 1, date: 1 }, { unique: true });
activitySchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('Activity', activitySchema);
