import env from '../config/env.js';
import { HTTP_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/apiError.js';
import logger from '../utils/logger.js';

export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Log error internally
  logger.error(`[${req.method}] ${req.originalUrl} - ${err.message}`, env.isDevelopment ? err.stack : '');

  // 1. Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    const message = `Resource not found with invalid id: ${err.value}`;
    error = new ApiError(HTTP_STATUS.NOT_FOUND, message);
  }

  // 2. Mongoose Duplicate Key Error (Code 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    const value = err.keyValue ? err.keyValue[field] : '';
    const message = `Duplicate value '${value}' entered for ${field}. Please use another value.`;
    error = new ApiError(HTTP_STATUS.CONFLICT, message);
  }

  // 3. Mongoose Validation Error
  if (err.name === 'ValidationError' && !(err instanceof ApiError)) {
    const errors = Object.values(err.errors || {}).map((val) => ({
      field: val.path,
      message: val.message,
    }));
    error = new ApiError(HTTP_STATUS.BAD_REQUEST, 'Validation error', errors);
  }

  // 4. JWT Errors
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid authentication token');
  }
  if (err.name === 'TokenExpiredError') {
    error = new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication token has expired');
  }

  // Determine final status & response
  const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = error.message || 'Internal Server Error';

  const responsePayload = {
    success: false,
    message,
  };

  if (error.errors && error.errors.length > 0) {
    responsePayload.errors = error.errors;
  }

  if (env.isDevelopment && error.stack) {
    responsePayload.stack = error.stack;
  }

  return res.status(statusCode).json(responsePayload);
};

export const notFoundHandler = (req, res, next) => {
  const err = new ApiError(HTTP_STATUS.NOT_FOUND, `Cannot ${req.method} ${req.originalUrl}`);
  next(err);
};

export default { errorHandler, notFoundHandler };
