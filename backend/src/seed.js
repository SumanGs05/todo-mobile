require('dotenv').config({ path: './config.env' });
const mongoose = require('mongoose');
const Todo = require('./models/Todo');
const Activity = require('./models/Activity');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-app');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Todo.deleteMany({});
    await Activity.deleteMany({});
    console.log('Cleared existing data');

    // Sample todos
    const todos = [
      // Work category
      { title: 'Review pull requests', category: 'Work', completed: false },
      { title: 'Update project documentation', category: 'Work', completed: false },
      { title: 'Team standup meeting', category: 'Work', completed: true, completedAt: new Date() },
      { title: 'Deploy to staging', category: 'Work', completed: false },
      { title: 'Code review session', category: 'Work', completed: true, completedAt: new Date() },

      // Personal category
      { title: 'Grocery shopping', category: 'Personal', completed: false },
      { title: 'Call mom', category: 'Personal', completed: true, completedAt: new Date() },
      { title: 'Pay electricity bill', category: 'Personal', completed: false },
      { title: 'Schedule dentist appointment', category: 'Personal', completed: false },

      // Health category
      { title: 'Morning run - 5km', category: 'Health', completed: true, completedAt: new Date() },
      { title: 'Drink 8 glasses of water', category: 'Health', completed: false },
      { title: 'Meditation - 15 minutes', category: 'Health', completed: false },
      { title: 'Take vitamins', category: 'Health', completed: true, completedAt: new Date() },

      // Learning category
      { title: 'Read React Native docs', category: 'Learning', completed: false },
      { title: 'Complete TypeScript course', category: 'Learning', completed: false },
      { title: 'Practice system design', category: 'Learning', completed: true, completedAt: new Date() },
      { title: 'Watch AWS certification video', category: 'Learning', completed: false },

      // Shopping category
      { title: 'New laptop charger', category: 'Shopping', completed: false },
      { title: 'Running shoes', category: 'Shopping', completed: true, completedAt: new Date() },
      { title: 'Desk lamp', category: 'Shopping', completed: false },
    ];

    await Todo.insertMany(todos);
    console.log(`Inserted ${todos.length} todos`);

    // Generate sample activity data for the last 90 days
    const activities = [];
    const today = new Date();
    
    for (let i = 0; i < 90; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Random activity count (0-12) with some pattern
      let count = Math.floor(Math.random() * 8);
      
      // Make weekends less active
      if (date.getDay() === 0 || date.getDay() === 6) {
        count = Math.floor(count / 2);
      }
      
      // Make recent days more active
      if (i < 14) {
        count = Math.min(count + 2, 12);
      }

      if (count > 0 || Math.random() > 0.3) {
        activities.push({
          date: dateStr,
          count: count,
          codingHours: Math.floor(Math.random() * 8) + 1,
        });
      }
    }

    await Activity.insertMany(activities);
    console.log(`Inserted ${activities.length} activity records`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample data created:');
    console.log('- 5 categories: Work, Personal, Health, Learning, Shopping');
    console.log('- 20 todos with various completion states');
    console.log('- 90 days of activity history');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();

