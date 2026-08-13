import BaseService from './base.service.js';
import User from '../models/User.js';
import { ConflictError, NotFoundError } from '../utils/apiError.js';
import { ROLES } from '../config/constants.js';

export class UserService extends BaseService {
  constructor() {
    super(User, 'User');
  }

  async createAdminOrStaff(data) {
    const existing = await User.findOne({ email: data.email.toLowerCase() });
    if (existing) {
      throw new ConflictError('User with this email already exists');
    }

    const user = new User({
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone || '',
      passwordHash: data.password || 'Admin@123456',
      role: data.role || ROLES.ADMIN,
      permissions: data.permissions || [],
      status: 'active',
    });

    return user.save();
  }

  async updatePermissions(userId, permissions) {
    const user = await this.update(userId, { permissions });
    return user;
  }

  async toggleStatus(userId, status) {
    const user = await this.update(userId, { status });
    return user;
  }
}

export const userService = new UserService();
export default userService;
