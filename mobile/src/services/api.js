import axios from 'axios';
import Constants from 'expo-constants';

// API URL Configuration
// Priority: 1. Expo config extra, 2. Default for Android emulator
const API_BASE_URL = Constants.expoConfig?.extra?.apiUrl 

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('[API Error]', error.message);
    if (error.response) {
      return Promise.reject(new Error(error.response.data?.error || 'Server error'));
    } else if (error.request) {
      return Promise.reject(new Error('Network error - please check your connection'));
    }
    return Promise.reject(error);
  }
);

// Todo API
export const todoApi = {
  getCategories: () => api.get('/todos/categories'),
  getTodosByCategory: (category) => api.get(`/todos/category/${encodeURIComponent(category)}`),
  createTodo: (title, category) => api.post('/todos', { title, category }),
  toggleTodo: (id) => api.patch(`/todos/${id}/toggle`),
  deleteTodo: (id) => api.delete(`/todos/${id}`),
  deleteCategory: (category) => api.delete(`/todos/category/${encodeURIComponent(category)}`),
};

// Progress API
export const progressApi = {
  getStats: (category) => api.get('/progress/stats', { params: category ? { category } : {} }),
  getHeatmap: () => api.get('/progress/heatmap'),
  getStreak: () => api.get('/progress/streak'),
  getCodingHours: () => api.get('/progress/coding-hours'),
};

export default api;

