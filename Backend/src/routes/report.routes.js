import { Router } from 'express';
import reportController from '../controllers/report.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';

const router = Router();

router.use(
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_REPORTS)
);

router.get('/overview', reportController.getOverview);

export default router;
