import { Router } from 'express';
import invoiceController from '../controllers/invoice.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';
import { createInvoiceSchema, updateInvoiceStatusSchema } from '../validators/invoice.validator.js';

const router = Router();

router.use(authMiddleware);

// Patient: Get own invoices
router.get('/my-invoices', invoiceController.getMyInvoices);

// Admin / Super Admin: Get all invoices
router.get(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  invoiceController.list
);

router.post(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  validate(createInvoiceSchema),
  auditAction('GENERATE_INVOICE', 'Invoices'),
  invoiceController.create
);

router.get('/:id', invoiceController.getById);

// Settle / Mark as Paid
router.patch(
  '/:id/pay',
  auditAction('SETTLE_INVOICE', 'Invoices'),
  invoiceController.markPaid
);

router.delete(
  '/:id',
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_INVOICE', 'Invoices'),
  invoiceController.delete
);

export default router;
