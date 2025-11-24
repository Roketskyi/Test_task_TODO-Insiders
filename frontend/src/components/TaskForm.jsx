import { useState } from 'react';
import { useCreateTask } from '../hooks/useTasks';

const TaskForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [isOpen, setIsOpen] = useState(false);

  const createTask = useCreateTask();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;

    createTask.mutate(formData, {
      onSuccess: () => {
        setFormData({ title: '', description: '' });
        setIsOpen(false);
      },
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-primary w-full mb-6"
      >
        ➕ Створити нове завдання
      </button>
    );
  }

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold mb-4">Нове завдання</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Назва завдання *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="input"
            placeholder="Наприклад: Зробити покупки"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Опис (опціонально)
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="input min-h-[100px]"
            placeholder="Додайте деталі завдання..."
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="btn btn-primary flex-1"
            disabled={createTask.isPending || !formData.title.trim()}
          >
            {createTask.isPending ? 'Створення...' : 'Створити'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setFormData({ title: '', description: '' });
            }}
            className="btn btn-secondary flex-1"
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
