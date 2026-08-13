import Joi from 'joi';

export const objectIdSchema = Joi.object({
  id: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Invalid ObjectId format',
    }),
});

export const paginationQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  sort: Joi.string().allow(''),
  search: Joi.string().allow(''),
  status: Joi.string().allow(''),
}).unknown(true);

export default { objectIdSchema, paginationQuerySchema };
