import { Router } from 'express';
import authRoutes from './auth.routes.js';
import cmsRoutes from './cms.routes.js';
import contactRoutes from './contact.routes.js';
import healthRoutes from './health.routes.js';
import portfolioRoutes from './portfolio.routes.js';
import projectsRoutes from './projects.routes.js';
import skillsRoutes from './skills.routes.js';
import uploadRoutes from './upload.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/skills', skillsRoutes);
router.use('/projects', projectsRoutes);
router.use('/contact', contactRoutes);
router.use('/upload', uploadRoutes);
router.use('/cms', cmsRoutes);

export default router;
