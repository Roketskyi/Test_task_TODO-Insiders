import axios from './axios';

export const tasksAPI = {
  // Отримати всі завдання
  getTasks: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    
    const response = await axios.get(`/tasks?${params.toString()}`);
    return response.data;
  },

  // Отримати одне завдання
  getTask: async (id) => {
    const response = await axios.get(`/tasks/${id}`);
    return response.data;
  },

  // Створити завдання
  createTask: async (data) => {
    const response = await axios.post('/tasks', data);
    return response.data;
  },

  // Оновити завдання
  updateTask: async (id, data) => {
    const response = await axios.put(`/tasks/${id}`, data);
    return response.data;
  },

  // Видалити завдання
  deleteTask: async (id) => {
    const response = await axios.delete(`/tasks/${id}`);
    return response.data;
  },

  // Отримати статистику
  getStats: async () => {
    const response = await axios.get('/tasks/stats');
    return response.data;
  },
};
