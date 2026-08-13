import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { ROLES } from '../config/constants.js';
import User from '../models/User.js';
import Patient from '../models/Patient.js';
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../utils/apiError.js';

export class AuthService {
  generateTokens(user) {
    const payload = {
      sub: user._id.toString(),
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: user.permissions || [],
    };

    const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRES,
    });

    const refreshToken = jwt.sign(
      { sub: user._id.toString(), id: user._id.toString() },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRES }
    );

    return { accessToken, refreshToken };
  }

  async registerPatient(userData) {
    const existingUser = await User.findOne({ email: userData.email.toLowerCase() });
    if (existingUser) {
      throw new ConflictError('An account with this email already exists');
    }

    // 1. Create User account
    const user = new User({
      name: userData.name,
      email: userData.email.toLowerCase(),
      phone: userData.phone || '',
      passwordHash: userData.password,
      role: ROLES.PATIENT,
      permissions: [],
      status: 'active',
    });
    await user.save();

    // 2. Create associated Patient profile
    const patientCount = await Patient.countDocuments();
    const patientId = `PT-${String(patientCount + 1001).padStart(4, '0')}`;

    const patient = new Patient({
      userId: user._id,
      patientId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      dob: userData.dob || '',
      gender: userData.gender || 'female',
      bloodGroup: userData.bloodGroup || 'O+',
      address: userData.address || '',
      emergencyContact: userData.emergencyContact || {},
      status: 'active',
    });
    await patient.save();

    const tokens = this.generateTokens(user);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions,
        patientId: patient.patientId,
      },
      patient,
      ...tokens,
    };
  }

  async login(email, password) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (user.status !== 'active') {
      throw new UnauthorizedError(`Account is ${user.status}. Please contact administrator.`);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Update last login timestamp
    user.lastLoginAt = new Date();
    await user.save();

    // If patient, fetch patientId
    let patientId = null;
    if (user.role === ROLES.PATIENT) {
      const patient = await Patient.findOne({ userId: user._id });
      if (patient) patientId = patient.patientId;
    }

    const tokens = this.generateTokens(user);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions,
        avatar: user.avatar,
        patientId,
      },
      ...tokens,
    };
  }

  async refreshToken(refreshToken) {
    if (!refreshToken) {
      throw new UnauthorizedError('Refresh token is required');
    }

    try {
      const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
      const user = await User.findById(decoded.sub || decoded.id);

      if (!user || user.status !== 'active') {
        throw new UnauthorizedError('Invalid user session');
      }

      const tokens = this.generateTokens(user);
      return tokens;
    } catch (err) {
      throw new UnauthorizedError('Invalid or expired refresh token');
    }
  }

  async changePassword(userId, currentPassword, newPassword) {
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError('User');
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      throw new BadRequestError('Current password does not match');
    }

    user.passwordHash = newPassword;
    await user.save();

    return { message: 'Password updated successfully' };
  }

  async getMe(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError('User');
    }

    let patientProfile = null;
    if (user.role === ROLES.PATIENT) {
      patientProfile = await Patient.findOne({ userId: user._id });
    }

    return {
      user,
      patientProfile,
    };
  }
}

export const authService = new AuthService();
export default authService;
