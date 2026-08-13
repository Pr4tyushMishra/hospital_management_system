import Joi from 'joi';

export const createDoctorSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().trim().required(),
  phone: Joi.string().allow(''),
  departmentId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  specialization: Joi.string().required(),
  qualification: Joi.string().default('MD / MBBS'),
  experience: Joi.number().min(0).default(5),
  consultationFee: Joi.number().min(0).required(),
  bio: Joi.string().allow(''),
  avatar: Joi.string().allow(''),
  availability: Joi.array().items(
    Joi.object({
      day: Joi.string().valid('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday').required(),
      slots: Joi.array().items(Joi.string()).required(),
    })
  ).default([]),
});

export const updateDoctorSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  email: Joi.string().email().trim(),
  phone: Joi.string().allow(''),
  departmentId: Joi.string().regex(/^[0-9a-fA-F]{24}$/),
  specialization: Joi.string(),
  qualification: Joi.string(),
  experience: Joi.number().min(0),
  consultationFee: Joi.number().min(0),
  bio: Joi.string().allow(''),
  avatar: Joi.string().allow(''),
  availability: Joi.array().items(
    Joi.object({
      day: Joi.string().valid('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday').required(),
      slots: Joi.array().items(Joi.string()).required(),
    })
  ),
  status: Joi.string().valid('active', 'inactive', 'on_leave'),
});

export default { createDoctorSchema, updateDoctorSchema };
