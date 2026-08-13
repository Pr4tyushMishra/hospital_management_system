import BaseController from './base.controller.js';
import serviceService from '../services/service.service.js';

export class ServiceController extends BaseController {
  constructor() {
    super(serviceService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }
}

export const serviceController = new ServiceController();
export default serviceController;
