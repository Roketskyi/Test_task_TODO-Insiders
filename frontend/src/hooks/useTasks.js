import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksAPI } from '../api/tasks';
import toast from 'react-hot-toast';

// Query keys
export const TASKS_QUERY_KEY = 'tasks';
export const TASK_STATS_QUERY_KEY = 'taskStats';

// Hook для отримання списку завдань
export const useTasks = (filters = {}) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, filters],
    queryFn: () => tasksAPI.getTasks(filters),
  });
};

// Hook для отримання одного завдання
export const useTask = (id) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, id],
    queryFn: () => tasksAPI.getTask(id),
    enabled: !!id,
  });
};

// Hook для статистики
export const useTaskStats = () => {
  return useQuery({
    queryKey: [TASK_STATS_QUERY_KEY],
    queryFn: () => tasksAPI.getStats(),
  });
};

// Hook для створення завдання
export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tasksAPI.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [TASK_STATS_QUERY_KEY] });
      toast.success('Завдання створено!');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Помилка створення завдання';
      toast.error(message);
    },
  });
};

// Hook для оновлення завдання
export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => tasksAPI.updateTask(id, data),
    onMutate: async ({ id, data }) => {
      // Оптимістичне оновлення
      await queryClient.cancelQueries({ queryKey: [TASKS_QUERY_KEY] });

      const previousTasks = queryClient.getQueryData([TASKS_QUERY_KEY]);

      queryClient.setQueryData([TASKS_QUERY_KEY], (old) => {
        if (!old?.data?.tasks) return old;
        return {
          ...old,
          data: {
            ...old.data,
            tasks: old.data.tasks.map((task) =>
              task.id === id ? { ...task, ...data } : task
            ),
          },
        };
      });

      return { previousTasks };
    },
    onError: (error, variables, context) => {
      // Відкат при помилці
      if (context?.previousTasks) {
        queryClient.setQueryData([TASKS_QUERY_KEY], context.previousTasks);
      }
      const message = error.response?.data?.message || 'Помилка оновлення завдання';
      toast.error(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [TASK_STATS_QUERY_KEY] });
      toast.success('Завдання оновлено!');
    },
  });
};

// Hook для видалення завдання
export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tasksAPI.deleteTask,
    onMutate: async (id) => {
      // Оптимістичне видалення
      await queryClient.cancelQueries({ queryKey: [TASKS_QUERY_KEY] });

      const previousTasks = queryClient.getQueryData([TASKS_QUERY_KEY]);

      queryClient.setQueryData([TASKS_QUERY_KEY], (old) => {
        if (!old?.data?.tasks) return old;
        return {
          ...old,
          data: {
            ...old.data,
            tasks: old.data.tasks.filter((task) => task.id !== id),
            count: old.data.count - 1,
          },
        };
      });

      return { previousTasks };
    },
    onError: (error, variables, context) => {
      // Відкат при помилці
      if (context?.previousTasks) {
        queryClient.setQueryData([TASKS_QUERY_KEY], context.previousTasks);
      }
      const message = error.response?.data?.message || 'Помилка видалення завдання';
      toast.error(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [TASK_STATS_QUERY_KEY] });
      toast.success('Завдання видалено!');
    },
  });
};
