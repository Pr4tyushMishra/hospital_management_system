import BaseApiService from './BaseApiService';
import { mockDoctors } from './mockData';

class DoctorsService extends BaseApiService {
  constructor() {
    super('/doctors', mockDoctors, 'Doctor');
  }

  async getByDepartment(departmentId) {
    return this.list({ departmentId, status: 'active' });
  }

  async searchDoctors(query) {
    return this.list({ search: query, status: 'active' });
  }
}

export const doctorsService = new DoctorsService();
export default doctorsService;
