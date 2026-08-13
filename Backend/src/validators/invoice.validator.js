import Joi from 'joi';
import { ALL_INVOICE_STATUSES } from '../config/constants.js';

export const createInvoiceSchema = Joi.object({
  patientId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  appointmentId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).allow(null, ''),
  items: Joi.array().items(
    Joi.object({
      description: Joi.string().required(),
      amount: Joi.number().min(0).required(),
    })
  ).min(1).required(),
  tax: Joi.number().min(0).default(0),
  discount: Joi.number().min(0).default(0),
  paymentStatus: Joi.string().valid(...ALL_INVOICE_STATUSES).default('unpaid'),
  paymentMethod: Joi.string().valid('Credit Card', 'Debit Card', 'Cash', 'Insurance', 'Online', 'Bank Transfer').default('Credit Card'),
});

export const updateInvoiceStatusSchema = Joi.object({
  paymentStatus: Joi.string().valid(...ALL_INVOICE_STATUSES).required(),
  paymentMethod: Joi.string().valid('Credit Card', 'Debit Card', 'Cash', 'Insurance', 'Online', 'Bank Transfer'),
});

export default { createInvoiceSchema, updateInvoiceStatusSchema };
