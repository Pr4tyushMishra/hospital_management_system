import BaseService from './base.service.js';
import AuditLog from '../models/AuditLog.js';

export class AuditService extends BaseService {
  constructor() {
    super(AuditLog, 'Audit Log');
  }
}

export const auditService = new AuditService();
export default auditService;
