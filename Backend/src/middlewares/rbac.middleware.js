import { ROLES } from '../config/constants.js';
import { ForbiddenError, UnauthorizedError } from '../utils/apiError.js';

/**
 * Require one of the specified roles
 * @param  {...string} roles
 */
export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new UnauthorizedError());
  }

  if (!roles.includes(req.user.role)) {
    return next(
      new ForbiddenError(
        `Access denied. Role '${req.user.role}' is not authorized to access this resource.`
      )
    );
  }

  next();
};

/**
 * Require a specific permission for Admin/Staff (Super Admin bypasses)
 * @param  {...string} permissions
 */
export const requirePermission = (...permissions) => (req, res, next) => {
  if (!req.user) {
    return next(new UnauthorizedError());
  }

  // Super Admin possesses universal authorization
  if (req.user.role === ROLES.SUPER_ADMIN) {
    return next();
  }

  // Check user permissions array
  const hasPermission = permissions.some((perm) =>
    req.user.permissions?.includes(perm)
  );

  if (!hasPermission) {
    return next(
      new ForbiddenError(
        `Permission denied. Missing required permission: [${permissions.join(', ')}]`
      )
    );
  }

  next();
};

export default { requireRole, requirePermission };
