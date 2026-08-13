import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().trim().required(),
  password: Joi.string().min(6).max(128).required(),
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
});

export const loginSchema = Joi.object({
  email: Joi.string().email().trim().required(),
  password: Joi.string().required(),
});

export const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

export const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(6).max(128).required(),
});

export default {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
};
