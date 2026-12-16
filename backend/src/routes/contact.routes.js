import { Router } from 'express';
import {
  deleteMessage,
  listMessages,
  submitMessage,
  updateMessageStatus,
} from '../controllers/contact.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { contactLimiter } from '../middleware/rateLimit.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

router.post('/', contactLimiter, submitMessage);
router.get('/', requireAuth, requireAdmin, listMessages);
router.patch('/:id', requireAuth, requireAdmin, updateMessageStatus);
router.delete('/:id', requireAuth, requireAdmin, deleteMessage);

export default router;
