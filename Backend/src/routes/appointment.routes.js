import { Router } from 'express';
import appointmentController from '../controllers/appointment.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';
import {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
  cancelAppointmentSchema,
} from '../validators/appointment.validator.js';

const router = Router();

// Public booking (or authenticated booking)
router.post(
  '/',
  validate(createAppointmentSchema),
  appointmentController.book
);

// Authenticated routes
router.use(authMiddleware);

// Patient: Get own appointments
router.get('/my-appointments', appointmentController.getMyAppointments);

// Admin / Super Admin: Get all appointments
router.get(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_APPOINTMENTS),
  appointmentController.list
);

router.get('/:id', appointmentController.getById);

// Update status (Admin / Super Admin)
router.patch(
  '/:id/status',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_APPOINTMENTS),
  validate(updateAppointmentStatusSchema),
  auditAction('UPDATE_APPOINTMENT_STATUS', 'Appointments'),
  appointmentController.updateStatus
);

// Cancel appointment (Patient or Admin)
router.post(
  '/:id/cancel',
  validate(cancelAppointmentSchema),
  auditAction('CANCEL_APPOINTMENT', 'Appointments'),
  appointmentController.cancel
);

router.delete(
  '/:id',
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_APPOINTMENT', 'Appointments'),
  appointmentController.delete
);

export default router;
