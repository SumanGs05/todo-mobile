const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const Activity = require('../models/Activity');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Get all categories with todo counts for current user
router.get('/categories', async (req, res) => {
  try {
    const categories = await Todo.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: '$category',
          total: { $sum: 1 },
          completed: {
            $sum: { $cond: ['$completed', 1, 0] }
          }
        }
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          total: 1,
          completed: 1,
          pending: { $subtract: ['$total', '$completed'] }
        }
      },
      { $sort: { name: 1 } }
    ]);

    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Get all todos in a category for current user
router.get('/category/:name', async (req, res) => {
  try {
    const { name } = req.params;

    const todos = await Todo.find({ userId: req.user._id, category: name })
      .sort({ completed: 1, createdAt: -1 })
      .lean();

    res.json(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// Create new todo for current user
router.post('/', async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const todo = new Todo({
      userId: req.user._id,
      title: title.trim(),
      category: category?.trim() || 'General'
    });

    await todo.save();

    res.status(201).json(todo);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// Toggle todo completion
router.patch('/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, userId: req.user._id });
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const wasCompleted = todo.completed;
    todo.completed = !todo.completed;
    todo.completedAt = todo.completed ? new Date() : null;

    await todo.save();

    // Update activity count for current user
    const today = new Date().toISOString().split('T')[0];
    if (todo.completed && !wasCompleted) {
      await Activity.findOneAndUpdate(
        { userId: req.user._id, date: today },
        { $inc: { count: 1 } },
        { upsert: true }
      );
    } else if (!todo.completed && wasCompleted) {
      await Activity.findOneAndUpdate(
        { userId: req.user._id, date: today },
        { $inc: { count: -1 } },
        { upsert: true }
      );
    }

    res.json(todo);
  } catch (error) {
    console.error('Error toggling todo:', error);
    res.status(500).json({ error: 'Failed to toggle todo' });
  }
});

// Delete todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// Delete all todos in a category for current user
router.delete('/category/:name', async (req, res) => {
  try {
    const { name } = req.params;

    const result = await Todo.deleteMany({ userId: req.user._id, category: name });
    
    res.json({ 
      message: `Deleted ${result.deletedCount} todos from category "${name}"`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

module.exports = router;
