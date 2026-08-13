import { Router } from 'express';
import userController from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// All user management routes require Super Admin access
router.use(authMiddleware, requireRole(ROLES.SUPER_ADMIN));

router.get('/', userController.list);
router.post('/staff', auditAction('CREATE_STAFF', 'Users'), userController.createStaff);
router.get('/:id', userController.getById);
router.patch(
  '/:id/permissions',
  auditAction('UPDATE_PERMISSIONS', 'Users'),
  userController.updatePermissions
);
router.patch(
  '/:id/status',
  auditAction('TOGGLE_USER_STATUS', 'Users'),
  userController.toggleStatus
);
router.delete('/:id', auditAction('DELETE_USER', 'Users'), userController.delete);

export default router;
