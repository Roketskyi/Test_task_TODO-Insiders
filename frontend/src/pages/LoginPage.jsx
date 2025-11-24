import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    console.log('🔵 Form submit started');
    e.preventDefault();
    e.stopPropagation();
    
    setError('');
    setLoading(true);

    try {
      console.log('🔵 Calling login...');
      const result = await login(formData);
      console.log('🔵 Login result:', result);
      
      if (result.success) {
        console.log('✅ Login successful, navigating...');
        navigate('/dashboard');
      } else {
        console.log('❌ Login failed:', result.error);
        setError(result.error || 'Помилка входу. Перевірте дані.');
      }
    } catch (err) {
      console.error('❌ Login exception:', err);
      setError('Помилка входу. Спробуйте ще раз.');
    } finally {
      console.log('🔵 Setting loading to false');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📝 TODO App</h1>
          <p className="text-gray-600">Увійдіть до свого акаунту</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-lg leading-none">⚠️</span>
                  <span className="flex-1">{error}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setError('')}
                  className="text-red-700 hover:text-red-900 font-bold text-2xl leading-none flex-shrink-0"
                  aria-label="Закрити"
                >
                  ×
                </button>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input"
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Пароль
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full mb-4"
              disabled={loading}
            >
              {loading ? 'Вхід...' : 'Увійти'}
            </button>

            <p className="text-center text-sm text-gray-600">
              Немає акаунту?{' '}
              <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                Зареєструватися
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
