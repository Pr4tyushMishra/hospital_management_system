import { Router } from 'express';
import auditController from '../controllers/audit.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

router.use(authMiddleware, requireRole(ROLES.SUPER_ADMIN));

router.get('/', auditController.list);
router.get('/:id', auditController.getById);

export default router;
