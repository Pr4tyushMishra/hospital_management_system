import Joi from 'joi';
import { ALL_ENQUIRY_STATUSES } from '../config/constants.js';

export const createEnquirySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().trim().required(),
  phone: Joi.string().trim().allow(''),
  subject: Joi.string().trim().min(3).max(200).required(),
  message: Joi.string().trim().min(5).max(2000).required(),
});

export const updateEnquiryStatusSchema = Joi.object({
  status: Joi.string().valid(...ALL_ENQUIRY_STATUSES).required(),
  responseNotes: Joi.string().allow(''),
  assignedTo: Joi.string().regex(/^[0-9a-fA-F]{24}$/).allow(null, ''),
});

export default { createEnquirySchema, updateEnquiryStatusSchema };
