/**
 * Custom Object-Oriented Error Hierarchy for CarePulse HMS
 */

export class AppError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    this.timestamp = new Date().toISOString();
  }

  getUserMessage() {
    return this.message || 'An unexpected application error occurred. Please try again.';
  }
}

export class ApiError extends AppError {
  constructor(message, statusCode = 500, errors = []) {
    super(message, statusCode, errors);
    this.errors = errors;
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation failed', errors = []) {
    super(message, 400, errors);
    this.errors = errors;
  }

  getFieldErrors() {
    const errorMap = {};
    if (Array.isArray(this.errors)) {
      this.errors.forEach((err) => {
        if (err.field) {
          errorMap[err.field] = err.message;
        }
      });
    }
    return errorMap;
  }
}

export class AuthError extends AppError {
  constructor(message = 'Authentication required. Please login.') {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Access denied. You do not have permission to view this resource.') {
    super(message, 403);
  }
}

export class NetworkError extends AppError {
  constructor(message = 'Network connectivity issue. Please check your internet connection.') {
    super(message, 0);
  }
}
