import BaseController from './base.controller.js';
import departmentService from '../services/department.service.js';

export class DepartmentController extends BaseController {
  constructor() {
    super(departmentService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { code: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }
}

export const departmentController = new DepartmentController();
export default departmentController;
