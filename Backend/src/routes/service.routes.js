import { Router } from 'express';
import serviceController from '../controllers/service.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Public tariffs
router.get('/', serviceController.list);
router.get('/:id', serviceController.getById);

// Admin & Super Admin mutations
router.post(
  '/',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  auditAction('CREATE_SERVICE', 'Services'),
  serviceController.create
);

router.patch(
  '/:id',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  auditAction('UPDATE_SERVICE', 'Services'),
  serviceController.update
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_SERVICE', 'Services'),
  serviceController.delete
);

export default router;
