import { Router } from 'express';
import {
  activityHandlers,
  blogHandlers,
  educationHandlers,
  experienceHandlers,
  serviceHandlers,
  testimonialHandlers,
} from '../controllers/cms.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { requireDatabase } from '../middleware/requireDb.js';

const router = Router();

router.use(requireDatabase);

function registerResourceRoutes(path, handlers) {
  router.get(`/${path}`, handlers.list);
  router.post(`/${path}`, requireAuth, requireAdmin, handlers.create);
  router.put(`/${path}/:id`, requireAuth, requireAdmin, handlers.update);
  router.delete(`/${path}/:id`, requireAuth, requireAdmin, handlers.remove);
}

registerResourceRoutes('experiences', experienceHandlers);
registerResourceRoutes('educations', educationHandlers);
registerResourceRoutes('services', serviceHandlers);
registerResourceRoutes('testimonials', testimonialHandlers);
registerResourceRoutes('blogs', blogHandlers);
registerResourceRoutes('activities', activityHandlers);

export default router;
