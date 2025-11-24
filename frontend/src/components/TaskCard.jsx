import { useState } from 'react';
import { useUpdateTask, useDeleteTask } from '../hooks/useTasks';

const STATUS_CONFIG = {
  todo: {
    label: 'To Do',
    className: 'badge-todo',
    next: 'in_progress',
  },
  in_progress: {
    label: 'In Progress',
    className: 'badge-in-progress',
    next: 'done',
  },
  done: {
    label: 'Done',
    className: 'badge-done',
    next: null,
  },
};

const TaskCard = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || '',
    status: task.status,
  });

  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const handleStatusChange = () => {
    const nextStatus = STATUS_CONFIG[task.status].next;
    if (nextStatus) {
      updateTask.mutate({ id: task.id, data: { status: nextStatus } });
    }
  };

  const handleSave = () => {
    if (!editData.title.trim()) return;
    updateTask.mutate(
      { id: task.id, data: editData },
      {
        onSuccess: () => setIsEditing(false),
      }
    );
  };

  const handleDelete = () => {
    if (window.confirm('Ви впевнені, що хочете видалити це завдання?')) {
      deleteTask.mutate(task.id);
    }
  };

  if (isEditing) {
    return (
      <div className="card">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Назва завдання
          </label>
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="input"
            placeholder="Назва завдання"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Опис
          </label>
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            className="input min-h-[100px]"
            placeholder="Опис завдання"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Статус
          </label>
          <select
            value={editData.status}
            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
            className="input"
          >
            <option value="todo">📋 To Do</option>
            <option value="in_progress">⏳ In Progress</option>
            <option value="done">✅ Done</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button onClick={handleSave} className="btn btn-primary flex-1">
            💾 Зберегти
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setEditData({
                title: task.title,
                description: task.description || '',
                status: task.status,
              });
            }}
            className="btn btn-secondary flex-1"
          >
            ❌ Скасувати
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <span className={`badge ${STATUS_CONFIG[task.status].className}`}>
          {STATUS_CONFIG[task.status].label}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 mb-4 whitespace-pre-wrap flex-grow">{task.description}</p>
      )}

      <div className="mt-auto">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>Створено: {new Date(task.createdAt).toLocaleDateString('uk-UA')}</span>
        </div>

        <div className="flex gap-2">
          {STATUS_CONFIG[task.status].next && (
            <button
              onClick={handleStatusChange}
              className="btn btn-success flex-1 text-sm"
              disabled={updateTask.isPending}
            >
              → {STATUS_CONFIG[STATUS_CONFIG[task.status].next].label}
            </button>
          )}
          <button
            onClick={() => {
              setEditData({
                title: task.title,
                description: task.description || '',
                status: task.status,
              });
              setIsEditing(true);
            }}
            className="btn btn-secondary text-sm"
          >
            ✏️ Редагувати
          </button>
          <button
            onClick={handleDelete}
            className="btn btn-danger text-sm"
            disabled={deleteTask.isPending}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
