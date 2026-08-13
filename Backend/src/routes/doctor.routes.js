import { Router } from 'express';
import doctorController from '../controllers/doctor.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { ROLES } from '../config/constants.js';
import { createDoctorSchema, updateDoctorSchema } from '../validators/doctor.validator.js';

const router = Router();

// Publicly readable endpoints (for website and doctor directory)
router.get('/', doctorController.list);
router.get('/:id', doctorController.getById);
router.get('/:id/slots', doctorController.getSlots);

// Admin & Super Admin mutation endpoints
router.post(
  '/',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  validate(createDoctorSchema),
  auditAction('CREATE_DOCTOR', 'Doctors'),
  doctorController.create
);

router.patch(
  '/:id',
  authMiddleware,
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  validate(updateDoctorSchema),
  auditAction('UPDATE_DOCTOR', 'Doctors'),
  doctorController.update
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_DOCTOR', 'Doctors'),
  doctorController.delete
);

export default router;
