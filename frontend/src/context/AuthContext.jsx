import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children, queryClient }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Перевірка аутентифікації при завантаженні
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Опціонально: перевірити токен на сервері
          // const response = await authAPI.getMe();
          // setUser(response.data.user);
        } catch (error) {
          console.error('Auth init error:', error);
          // Очистити дані при помилці
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Реєстрація
  const register = async (data) => {
    try {
      const response = await authAPI.register(data);
      const { user, accessToken, refreshToken } = response.data;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);

      // Очистити кеш React Query при реєстрації
      if (queryClient) {
        queryClient.clear();
      }

      toast.success('Реєстрація успішна!');
      return { success: true };
    } catch (error) {
      let message = 'Помилка реєстрації';
      
      if (error.response?.status === 400) {
        if (error.response.data?.message?.includes('already exists')) {
          message = 'Користувач з таким email вже існує';
        } else if (error.response.data?.errors) {
          // Показати першу помилку валідації
          message = error.response.data.errors[0]?.message || message;
        } else if (error.response.data?.message) {
          message = error.response.data.message;
        }
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.message) {
        message = error.message;
      }
      
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Вхід
  const login = async (data) => {
    try {
      const response = await authAPI.login(data);
      const { user, accessToken, refreshToken } = response.data;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);

      // Очистити кеш React Query при вході нового користувача
      if (queryClient) {
        queryClient.clear();
      }

      toast.success('Вхід успішний!');
      return { success: true };
    } catch (error) {
      let message = 'Помилка входу';
      
      if (error.response?.status === 401) {
        message = 'Невірний email або пароль';
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.message) {
        message = error.message;
      }
      
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Вихід
  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authAPI.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      setUser(null);
      
      // Очистити кеш React Query при виході
      if (queryClient) {
        queryClient.clear();
      }
      
      toast.success('Ви вийшли з системи');
    }
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
