import BaseApiService from './BaseApiService';
import { mockDepartments } from './mockData';

class DepartmentsService extends BaseApiService {
  constructor() {
    super('/departments', mockDepartments, 'Department');
  }
}

export const departmentsService = new DepartmentsService();
export default departmentsService;
