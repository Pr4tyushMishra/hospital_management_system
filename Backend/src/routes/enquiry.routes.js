import { Router } from 'express';
import enquiryController from '../controllers/enquiry.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { enquiryLimiter } from '../middlewares/rateLimit.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';
import { createEnquirySchema, updateEnquiryStatusSchema } from '../validators/enquiry.validator.js';

const router = Router();

// Public submission
router.post('/', enquiryLimiter, validate(createEnquirySchema), enquiryController.create);

// Staff management
router.use(authMiddleware);

router.get(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_ENQUIRIES),
  enquiryController.list
);

router.get('/:id', enquiryController.getById);

router.patch(
  '/:id/respond',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_ENQUIRIES),
  validate(updateEnquiryStatusSchema),
  auditAction('RESPOND_ENQUIRY', 'Enquiries'),
  enquiryController.respond
);

router.delete(
  '/:id',
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_ENQUIRY', 'Enquiries'),
  enquiryController.delete
);

export default router;
