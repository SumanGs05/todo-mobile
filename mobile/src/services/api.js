import axios from 'axios';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API URL Configuration
const API_BASE_URL = Constants.expoConfig?.extra?.apiUrl || 'http://10.0.2.2:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor - add auth token
api.interceptors.request.use(
  async (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    
    // Add token to request if available
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      // Ignore storage errors
    }
    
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
      // Handle 401 - unauthorized
      if (error.response.status === 401) {
        // Token expired or invalid - will be handled by AuthContext
      }
      return Promise.reject(new Error(error.response.data?.error || 'Server error'));
    } else if (error.request) {
      return Promise.reject(new Error('Network error - please check your connection'));
    }
    return Promise.reject(error);
  }
);

// Auth API (doesn't need token for register/login)
export const authApi = {
  register: async (username, email, password) => {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, {
      username,
      email,
      password,
    });
    return response.data;
  },
  
  login: async (email, password) => {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  },
  
  logout: async () => {
    const token = await AsyncStorage.getItem('authToken');
    const response = await axios.post(
      `${API_BASE_URL}/auth/logout`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
  },
  
  getMe: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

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
