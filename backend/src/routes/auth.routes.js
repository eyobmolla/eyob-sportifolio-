import { Router } from 'express';
import { changePassword, getMe, login } from '../controllers/auth.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.post('/login', authLimiter, login);
router.get('/me', requireAuth, requireAdmin, getMe);
router.patch('/password', requireAuth, requireAdmin, changePassword);

export default router;
