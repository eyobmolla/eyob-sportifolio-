import { Router } from 'express';
import {
  addSkillToCategory,
  createSkillCategory,
  deleteSkillCategory,
  deleteSkillFromCategory,
  listSkillCategories,
  updateSkillCategory,
} from '../controllers/skills.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.get('/', listSkillCategories);
router.post('/', requireAuth, requireAdmin, createSkillCategory);
router.put('/:id', requireAuth, requireAdmin, updateSkillCategory);
router.delete('/:id', requireAuth, requireAdmin, deleteSkillCategory);
router.post('/:id/items', requireAuth, requireAdmin, addSkillToCategory);
router.delete('/:id/items/:skillId', requireAuth, requireAdmin, deleteSkillFromCategory);

export default router;
