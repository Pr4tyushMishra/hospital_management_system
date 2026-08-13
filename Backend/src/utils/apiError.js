import { HTTP_STATUS } from '../config/constants.js';

export class ApiError extends Error {
  constructor(statusCode, message = 'An error occurred', errors = [], isOperational = true) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends ApiError {
  constructor(message = 'Bad Request', errors = []) {
    super(HTTP_STATUS.BAD_REQUEST, message, errors);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized access: Invalid or missing token') {
    super(HTTP_STATUS.UNAUTHORIZED, message);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden: You do not have permission to perform this action') {
    super(HTTP_STATUS.FORBIDDEN, message);
  }
}

export class NotFoundError extends ApiError {
  constructor(resource = 'Resource', message = null) {
    super(HTTP_STATUS.NOT_FOUND, message || `${resource} not found`);
  }
}

export class ConflictError extends ApiError {
  constructor(message = 'Resource conflict or duplicate entry') {
    super(HTTP_STATUS.CONFLICT, message);
  }
}

export class ValidationError extends ApiError {
  constructor(message = 'Validation failed', errors = []) {
    super(HTTP_STATUS.BAD_REQUEST, message, errors);
  }
}

export class InternalServerError extends ApiError {
  constructor(message = 'Internal server error') {
    super(HTTP_STATUS.INTERNAL_SERVER_ERROR, message, [], false);
  }
}

export default ApiError;
