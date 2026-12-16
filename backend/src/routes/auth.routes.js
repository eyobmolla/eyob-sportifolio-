import { Router } from 'express';
import {
  changePassword,
  disableTwoFactor,
  enableTwoFactor,
  getMe,
  login,
  setupTwoFactor,
  updateProfile,
  verifyTwoFactorLogin,
} from '../controllers/auth.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.post('/login', authLimiter, login);
router.post('/login/2fa', authLimiter, verifyTwoFactorLogin);
router.get('/me', requireAuth, requireAdmin, getMe);
router.patch('/profile', requireAuth, requireAdmin, updateProfile);
router.patch('/password', authLimiter, requireAuth, requireAdmin, changePassword);
router.post('/2fa/setup', requireAuth, requireAdmin, setupTwoFactor);
router.post('/2fa/enable', authLimiter, requireAuth, requireAdmin, enableTwoFactor);
router.post('/2fa/disable', authLimiter, requireAuth, requireAdmin, disableTwoFactor);

export default router;
