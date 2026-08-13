import { Router } from 'express';
import settingController from '../controllers/setting.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Publicly readable hospital parameters
router.get('/', settingController.getSettings);

// Super Admin update
router.put(
  '/',
  authMiddleware,
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('UPDATE_SETTINGS', 'Settings'),
  settingController.updateSettings
);

export default router;
