import { Task } from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Отримати всі завдання користувача
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const userId = req.user.userId;

    // Побудова фільтрів
    const where = { userId };

    if (status) {
      where.status = status;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    // Отримання завдань
    const tasks = await Task.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: {
        tasks,
        count: tasks.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Отримати одне завдання
// @route   GET /api/tasks/:id
// @access  Private
export const getTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const task = await Task.findOne({
      where: { id, userId },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.json({
      success: true,
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Створити нове завдання
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const userId = req.user.userId;

    const task = await Task.create({
      title,
      description,
      status: status || 'todo',
      userId,
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Оновити завдання
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.userId;

    const task = await Task.findOne({
      where: { id, userId },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Оновлення полів
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    await task.save();

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Видалити завдання
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const task = await Task.findOne({
      where: { id, userId },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    await task.destroy();

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Отримати статистику завдань
// @route   GET /api/tasks/stats
// @access  Private
export const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const [total, todo, inProgress, done] = await Promise.all([
      Task.count({ where: { userId } }),
      Task.count({ where: { userId, status: 'todo' } }),
      Task.count({ where: { userId, status: 'in_progress' } }),
      Task.count({ where: { userId, status: 'done' } }),
    ]);

    res.json({
      success: true,
      data: {
        total,
        todo,
        inProgress,
        done,
      },
    });
  } catch (error) {
    next(error);
  }
};
