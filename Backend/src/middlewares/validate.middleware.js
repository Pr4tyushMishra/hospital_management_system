import { ValidationError } from '../utils/apiError.js';

/**
 * Validate request property (body, query, params) against a Joi schema
 * @param {import('joi').ObjectSchema} schema
 * @param {'body'|'query'|'params'} source
 */
export const validate = (schema, source = 'body') => (req, res, next) => {
  if (!schema) return next();

  const { error, value } = schema.validate(req[source], {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errorDetails = error.details.map((detail) => ({
      field: detail.path.join('.'),
      message: detail.message.replace(/"/g, ''),
    }));

    return next(new ValidationError('Input validation failed', errorDetails));
  }

  // Assign cleaned values back to request
  req[source] = value;
  next();
};

export default validate;
