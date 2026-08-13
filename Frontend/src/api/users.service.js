import BaseApiService from './BaseApiService';
import { mockUsers } from './mockData';

class UsersService extends BaseApiService {
  constructor() {
    super('/users', mockUsers, 'User');
  }

  async updatePermissions(userId, permissions) {
    return this.patch(userId, { permissions });
  }

  async toggleStatus(userId, status) {
    return this.patch(userId, { status });
  }
}

export const usersService = new UsersService();
export default usersService;
