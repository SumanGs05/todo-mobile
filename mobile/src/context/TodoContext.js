import React, { createContext, useContext, useState, useCallback } from 'react';
import { todoApi, progressApi } from '../services/api';

const TodoContext = createContext(null);

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, percentage: 0, category: 'all' });
  const [heatmap, setHeatmap] = useState([]);
  const [streak, setStreak] = useState(0);
  const [codingHours, setCodingHours] = useState({ hours: 0, target: 8 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null); // null = all categories

  const clearError = useCallback(() => setError(null), []);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const data = await todoApi.getCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch todos for a category
  const fetchTodosByCategory = useCallback(async (category) => {
    try {
      setLoading(true);
      const data = await todoApi.getTodosByCategory(category);
      setTodos(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create todo with optimistic update
  const createTodo = useCallback(async (title, category) => {
    const tempId = `temp-${Date.now()}`;
    const optimisticTodo = {
      _id: tempId,
      title,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((prev) => [optimisticTodo, ...prev]);

    try {
      const newTodo = await todoApi.createTodo(title, category);
      setTodos((prev) => prev.map((t) => (t._id === tempId ? newTodo : t)));
      setError(null);
      return newTodo;
    } catch (err) {
      setTodos((prev) => prev.filter((t) => t._id !== tempId));
      setError(err.message);
      throw err;
    }
  }, []);

  // Toggle todo with optimistic update
  const toggleTodo = useCallback(async (id) => {
    const todo = todos.find((t) => t._id === id);
    if (!todo) return;

    setTodos((prev) =>
      prev.map((t) =>
        t._id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
          : t
      )
    );

    try {
      await todoApi.toggleTodo(id);
      setError(null);
    } catch (err) {
      setTodos((prev) =>
        prev.map((t) =>
          t._id === id
            ? { ...t, completed: todo.completed, completedAt: todo.completedAt }
            : t
        )
      );
      setError(err.message);
    }
  }, [todos]);

  // Delete todo with optimistic update
  const deleteTodo = useCallback(async (id) => {
    const todo = todos.find((t) => t._id === id);
    if (!todo) return;

    setTodos((prev) => prev.filter((t) => t._id !== id));

    try {
      await todoApi.deleteTodo(id);
      setError(null);
    } catch (err) {
      setTodos((prev) => [...prev, todo]);
      setError(err.message);
    }
  }, [todos]);

  // Delete category (all todos in it)
  const deleteCategory = useCallback(async (categoryName) => {
    try {
      await todoApi.deleteCategory(categoryName);
      setCategories((prev) => prev.filter((c) => c.name !== categoryName));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch progress stats (optional category filter)
  const fetchStats = useCallback(async (category = null) => {
    try {
      const data = await progressApi.getStats(category);
      setStats(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch heatmap
  const fetchHeatmap = useCallback(async () => {
    try {
      const data = await progressApi.getHeatmap();
      setHeatmap(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch streak
  const fetchStreak = useCallback(async () => {
    try {
      const data = await progressApi.getStreak();
      setStreak(data.streak);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch coding hours
  const fetchCodingHours = useCallback(async () => {
    try {
      const data = await progressApi.getCodingHours();
      setCodingHours(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch all progress data
  const fetchAllProgress = useCallback(async (category = null) => {
    setLoading(true);
    setSelectedCategory(category);
    await Promise.all([
      fetchStats(category), 
      fetchHeatmap(), 
      fetchStreak(), 
      fetchCodingHours()
    ]);
    setLoading(false);
  }, [fetchStats, fetchHeatmap, fetchStreak, fetchCodingHours]);

  // Select category for progress view
  const selectProgressCategory = useCallback(async (category) => {
    setSelectedCategory(category);
    await fetchStats(category);
  }, [fetchStats]);

  const value = {
    categories,
    todos,
    stats,
    heatmap,
    streak,
    codingHours,
    loading,
    error,
    selectedCategory,
    fetchCategories,
    fetchTodosByCategory,
    createTodo,
    toggleTodo,
    deleteTodo,
    deleteCategory,
    fetchAllProgress,
    selectProgressCategory,
    clearError,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export default TodoContext;
