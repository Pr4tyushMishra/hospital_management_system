import Joi from 'joi';

export const createPatientSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().trim().required(),
  phone: Joi.string().trim().allow(''),
  dob: Joi.string().allow(''),
  gender: Joi.string().valid('male', 'female', 'other').default('female'),
  bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown').default('O+'),
  address: Joi.string().allow(''),
  emergencyContact: Joi.object({
    name: Joi.string().allow(''),
    phone: Joi.string().allow(''),
    relationship: Joi.string().allow(''),
  }).default({}),
  medicalHistory: Joi.array().items(Joi.string()).default([]),
  allergies: Joi.array().items(Joi.string()).default([]),
});

export const updatePatientSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  email: Joi.string().email().trim(),
  phone: Joi.string().trim().allow(''),
  dob: Joi.string().allow(''),
  gender: Joi.string().valid('male', 'female', 'other'),
  bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'),
  address: Joi.string().allow(''),
  emergencyContact: Joi.object({
    name: Joi.string().allow(''),
    phone: Joi.string().allow(''),
    relationship: Joi.string().allow(''),
  }),
  medicalHistory: Joi.array().items(Joi.string()),
  allergies: Joi.array().items(Joi.string()),
  status: Joi.string().valid('active', 'inactive'),
});

export default { createPatientSchema, updatePatientSchema };
