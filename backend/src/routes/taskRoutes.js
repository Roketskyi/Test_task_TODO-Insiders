import express from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/auth.js';
import {
  taskValidation,
  taskUpdateValidation,
  uuidValidation,
  statusFilterValidation,
} from '../middleware/validation.js';

const router = express.Router();

// Всі маршрути захищені
router.use(authenticate);

// Stats route (має бути перед :id route)
router.get('/stats', getTaskStats);

// CRUD routes
router.get('/', statusFilterValidation, getTasks);
router.get('/:id', uuidValidation, getTask);
router.post('/', taskValidation, createTask);
router.put('/:id', [...uuidValidation, ...taskUpdateValidation], updateTask);
router.delete('/:id', uuidValidation, deleteTask);

export default router;
