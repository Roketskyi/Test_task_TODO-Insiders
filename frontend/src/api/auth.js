import axios from './axios';

export const authAPI = {
  // Реєстрація
  register: async (data) => {
    const response = await axios.post('/auth/register', data);
    return response.data;
  },

  // Вхід
  login: async (data) => {
    const response = await axios.post('/auth/login', data);
    return response.data;
  },

  // Вихід
  logout: async (refreshToken) => {
    const response = await axios.post('/auth/logout', { refreshToken });
    return response.data;
  },

  // Отримання поточного користувача
  getMe: async () => {
    const response = await axios.get('/auth/me');
    return response.data;
  },

  // Оновлення токена
  refreshToken: async (refreshToken) => {
    const response = await axios.post('/auth/refresh', { refreshToken });
    return response.data;
  },
};
