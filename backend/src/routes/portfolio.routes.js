import { Router } from 'express';
import {
  deleteResume,
  downloadResume,
  getAdminOverviewStats,
  getPublicPortfolio,
  updateAbout,
  updateContact,
  updateHero,
  updateResume,
} from '../controllers/portfolio.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.get('/', getPublicPortfolio);
router.get('/resume/download', downloadResume);
router.get('/overview-stats', requireAuth, requireAdmin, getAdminOverviewStats);
router.put('/hero', requireAuth, requireAdmin, updateHero);
router.put('/about', requireAuth, requireAdmin, updateAbout);
router.put('/contact', requireAuth, requireAdmin, updateContact);
router.put('/resume', requireAuth, requireAdmin, updateResume);
router.delete('/resume', requireAuth, requireAdmin, deleteResume);

export default router;
