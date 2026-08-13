import { Router } from 'express';
import contentController from '../controllers/content.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';

const router = Router();

// Publicly readable
router.get('/notices', contentController.getNotices);
router.get('/faqs', contentController.getFaqs);

// Secured content management
router.use(
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_CONTENT)
);

router.post('/notices', auditAction('CREATE_NOTICE', 'Content'), contentController.createNotice);
router.patch('/notices/:id', auditAction('UPDATE_NOTICE', 'Content'), contentController.updateNotice);
router.delete('/notices/:id', auditAction('DELETE_NOTICE', 'Content'), contentController.deleteNotice);

router.post('/faqs', auditAction('CREATE_FAQ', 'Content'), contentController.createFaq);
router.patch('/faqs/:id', auditAction('UPDATE_FAQ', 'Content'), contentController.updateFaq);
router.delete('/faqs/:id', auditAction('DELETE_FAQ', 'Content'), contentController.deleteFaq);

export default router;
