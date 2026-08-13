import BaseController from './base.controller.js';
import auditService from '../services/audit.service.js';

export class AuditController extends BaseController {
  constructor() {
    super(auditService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.module) {
      filter.module = req.query.module;
    }
    if (req.query.action) {
      filter.action = req.query.action;
    }
    if (req.query.search) {
      filter.$or = [
        { actorName: { $regex: req.query.search, $options: 'i' } },
        { action: { $regex: req.query.search, $options: 'i' } },
        { module: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }
}

export const auditController = new AuditController();
export default auditController;
