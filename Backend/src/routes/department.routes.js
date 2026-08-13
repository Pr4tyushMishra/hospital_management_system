import { Router } from 'express';
import departmentController from '../controllers/department.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Publicly readable for website
router.get('/', departmentController.list);
router.get('/:id', departmentController.getById);

// Admin & Super Admin mutation endpoints
router.post(
  '/',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  auditAction('CREATE_DEPARTMENT', 'Departments'),
  departmentController.create
);

router.patch(
  '/:id',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  auditAction('UPDATE_DEPARTMENT', 'Departments'),
  departmentController.update
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_DEPARTMENT', 'Departments'),
  departmentController.delete
);

export default router;
