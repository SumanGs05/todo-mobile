const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const Activity = require('../models/Activity');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Get overall completion stats for current user (optional category filter)
router.get('/stats', async (req, res) => {
  try {
    const { category } = req.query;
    
    const filter = { userId: req.user._id };
    if (category) {
      filter.category = category;
    }
    
    const [totalResult, completedResult] = await Promise.all([
      Todo.countDocuments(filter),
      Todo.countDocuments({ ...filter, completed: true })
    ]);

    const stats = {
      total: totalResult,
      completed: completedResult,
      percentage: totalResult > 0 ? Math.round((completedResult / totalResult) * 100) : 0,
      category: category || 'all'
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Get 365 days of activity data for heatmap for current user
router.get('/heatmap', async (req, res) => {
  try {
    // Get date 365 days ago
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 364);
    const startDateStr = startDate.toISOString().split('T')[0];

    // Fetch activity data for current user
    const activities = await Activity.find({
      userId: req.user._id,
      date: { $gte: startDateStr }
    }).lean();

    // Create a map for quick lookup
    const activityMap = {};
    activities.forEach(a => {
      activityMap[a.date] = a.count;
    });

    // Generate 365 days of data
    const heatmapData = [];
    const today = new Date();
    
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      heatmapData.push({
        date: dateStr,
        count: activityMap[dateStr] || 0,
        dayOfWeek: date.getDay()
      });
    }

    res.json(heatmapData);
  } catch (error) {
    console.error('Error fetching heatmap:', error);
    res.status(500).json({ error: 'Failed to fetch heatmap data' });
  }
});

// Get current streak for current user
router.get('/streak', async (req, res) => {
  try {
    // Get all activities for current user sorted by date descending
    const activities = await Activity.find({ 
      userId: req.user._id,
      count: { $gt: 0 } 
    })
      .sort({ date: -1 })
      .lean();

    if (activities.length === 0) {
      return res.json({ streak: 0 });
    }

    // Calculate streak
    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Check if streak starts today or yesterday
    if (activities[0].date !== today && activities[0].date !== yesterdayStr) {
      return res.json({ streak: 0 });
    }

    // Count consecutive days
    let expectedDate = new Date(activities[0].date);
    
    for (const activity of activities) {
      const expectedDateStr = expectedDate.toISOString().split('T')[0];
      
      if (activity.date === expectedDateStr) {
        streak++;
        expectedDate.setDate(expectedDate.getDate() - 1);
      } else {
        break;
      }
    }

    res.json({ streak });
  } catch (error) {
    console.error('Error fetching streak:', error);
    res.status(500).json({ error: 'Failed to fetch streak' });
  }
});

// Get daily coding hours for current user
router.get('/coding-hours', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const activity = await Activity.findOne({ 
      userId: req.user._id,
      date: today 
    }).lean();
    
    const result = {
      date: today,
      hours: activity?.codingHours || 0,
      target: 8 // Daily target hours
    };

    res.json(result);
  } catch (error) {
    console.error('Error fetching coding hours:', error);
    res.status(500).json({ error: 'Failed to fetch coding hours' });
  }
});

// Update coding hours for current user
router.post('/coding-hours', async (req, res) => {
  try {
    const { hours } = req.body;
    const today = new Date().toISOString().split('T')[0];

    if (typeof hours !== 'number' || hours < 0) {
      return res.status(400).json({ error: 'Invalid hours value' });
    }

    const activity = await Activity.findOneAndUpdate(
      { userId: req.user._id, date: today },
      { $set: { codingHours: hours } },
      { upsert: true, new: true }
    );

    res.json({ date: today, hours: activity.codingHours });
  } catch (error) {
    console.error('Error updating coding hours:', error);
    res.status(500).json({ error: 'Failed to update coding hours' });
  }
});

module.exports = router;
