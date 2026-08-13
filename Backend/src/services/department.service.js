import BaseService from './base.service.js';
import Department from '../models/Department.js';

export class DepartmentService extends BaseService {
  constructor() {
    super(Department, 'Department');
  }
}

export const departmentService = new DepartmentService();
export default departmentService;
