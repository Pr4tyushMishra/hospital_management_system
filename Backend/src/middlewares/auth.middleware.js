import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.js';
import { UnauthorizedError, ForbiddenError } from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const authMiddleware = asyncHandler(async (req, res, next) => {
  let token = null;

  // Check Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) {
    throw new UnauthorizedError('Authentication token is missing. Please log in.');
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);

    // Fetch user and ensure account is active on every request
    const user = await User.findById(decoded.id || decoded.sub);
    if (!user) {
      throw new UnauthorizedError('User associated with this token no longer exists.');
    }

    if (user.status !== 'active') {
      throw new ForbiddenError(`Your account is ${user.status}. Please contact administration.`);
    }

    req.user = {
      id: user._id.toString(),
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: user.permissions || [],
      status: user.status,
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new UnauthorizedError('Access token has expired. Please refresh your session.');
    }
    if (error instanceof UnauthorizedError || error instanceof ForbiddenError) {
      throw error;
    }
    throw new UnauthorizedError('Invalid authentication token.');
  }
});

export default authMiddleware;
