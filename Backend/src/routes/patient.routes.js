import { Router } from 'express';
import patientController from '../controllers/patient.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { auditAction } from '../middlewares/audit.middleware.js';
import { PERMISSIONS, ROLES } from '../config/constants.js';
import { createPatientSchema, updatePatientSchema } from '../validators/patient.validator.js';

const router = Router();

router.use(authMiddleware);

// Patient's own profile
router.get('/profile/me', patientController.getMyProfile);

// Admin / Super Admin endpoints
router.get(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_PATIENTS),
  patientController.list
);

router.post(
  '/',
  requireRole(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  requirePermission(PERMISSIONS.MANAGE_PATIENTS),
  validate(createPatientSchema),
  auditAction('REGISTER_PATIENT', 'Patients'),
  patientController.create
);

router.get('/:id', patientController.getById);

router.patch(
  '/:id',
  validate(updatePatientSchema),
  auditAction('UPDATE_PATIENT', 'Patients'),
  patientController.update
);

router.delete(
  '/:id',
  requireRole(ROLES.SUPER_ADMIN),
  auditAction('DELETE_PATIENT', 'Patients'),
  patientController.delete
);

export default router;
