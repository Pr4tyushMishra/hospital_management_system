import BaseApiService from './BaseApiService';
import { mockAuditLogs } from './mockData';

class AuditLogsService extends BaseApiService {
  constructor() {
    super('/audit-logs', mockAuditLogs, 'AuditLog');
  }
}

export const auditLogsService = new AuditLogsService();
export default auditLogsService;
