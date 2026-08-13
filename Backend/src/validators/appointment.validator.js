import Joi from 'joi';
import { ALL_APPOINTMENT_STATUSES } from '../config/constants.js';

export const createAppointmentSchema = Joi.object({
  patientId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).allow('', null),
  patientName: Joi.string().allow(''),
  patientEmail: Joi.string().email().allow(''),
  patientPhone: Joi.string().allow(''),
  doctorId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  departmentId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  appointmentDate: Joi.string().regex(/^\d{4}-\d{2}-\d{2}$/).required().messages({
    'string.pattern.base': 'Appointment date must be in YYYY-MM-DD format',
  }),
  slot: Joi.string().required(),
  reason: Joi.string().trim().max(500).allow(''),
});

export const updateAppointmentStatusSchema = Joi.object({
  status: Joi.string().valid(...ALL_APPOINTMENT_STATUSES).required(),
  notes: Joi.string().allow(''),
  cancellationReason: Joi.string().allow(''),
});

export const cancelAppointmentSchema = Joi.object({
  reason: Joi.string().trim().max(300).default('Cancelled by patient'),
});

export default {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
  cancelAppointmentSchema,
};
