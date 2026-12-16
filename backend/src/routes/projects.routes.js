import { Router } from 'express';
import {
  createProject,
  deleteProject,
  listProjects,
  updateProject,
} from '../controllers/projects.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.get('/', listProjects);
router.post('/', requireAuth, requireAdmin, createProject);
router.put('/:id', requireAuth, requireAdmin, updateProject);
router.delete('/:id', requireAuth, requireAdmin, deleteProject);

export default router;
