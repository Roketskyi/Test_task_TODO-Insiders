import { useState } from 'react';
import { useTasks, useTaskStats } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import LoadingSpinner from '../components/LoadingSpinner';

const FILTER_OPTIONS = [
  { value: '', label: 'Всі завдання' },
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

const DashboardPage = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: tasksData, isLoading, error } = useTasks({
    status: statusFilter,
    search: searchQuery,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
  };

  const { data: statsData } = useTaskStats();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Помилка завантаження завдань</p>
      </div>
    );
  }

  const tasks = tasksData?.data?.tasks || [];
  const stats = statsData?.data || {};

  return (
    <div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Всього завдань</h3>
          <p className="text-3xl font-bold mt-2">{stats.total || 0}</p>
        </div>
        <div className="card bg-gradient-to-br from-gray-500 to-gray-600 text-white">
          <h3 className="text-sm font-medium opacity-90">To Do</h3>
          <p className="text-3xl font-bold mt-2">{stats.todo || 0}</p>
        </div>
        <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <h3 className="text-sm font-medium opacity-90">In Progress</h3>
          <p className="text-3xl font-bold mt-2">{stats.inProgress || 0}</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Done</h3>
          <p className="text-3xl font-bold mt-2">{stats.done || 0}</p>
        </div>
      </div>

      {/* Task Form */}
      <TaskForm />

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Фільтр за статусом
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              {FILTER_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Пошук
            </label>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input flex-1"
                placeholder="Шукати завдання... (Enter для пошуку)"
              />
              <button
                type="submit"
                className="btn btn-primary px-4"
                disabled={!searchInput.trim()}
              >
                🔍
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="btn btn-secondary px-4"
                  title="Очистити пошук"
                >
                  ✕
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {statusFilter || searchQuery
              ? 'Завдань не знайдено'
              : 'У вас поки немає завдань. Створіть перше!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
