import apiClient from './client';
import { BaseApiService } from './BaseApiService';
import { mockAuditLogs, mockSettings, mockUsers } from './mockData';

class ReportsService {
  async getOverview() {
    try {
      const response = await apiClient.get('/reports/overview');
      return response;
    } catch (error) {
      // Mock overview for visual charts & metrics
      return {
        success: true,
        data: {
          kpi: {
            totalPatients: 1482,
            totalDoctors: 48,
            totalAppointments: 326,
            totalRevenue: 148500,
            pendingAppointments: 18,
            pendingEnquiries: 7,
            bedOccupancyRate: 84.5,
            satisfactionRate: 98.2,
          },
          revenueTrends: [
            { month: 'Jan', revenue: 112000, appointments: 240 },
            { month: 'Feb', revenue: 125000, appointments: 280 },
            { month: 'Mar', revenue: 138000, appointments: 310 },
            { month: 'Apr', revenue: 142000, appointments: 295 },
            { month: 'May', revenue: 154000, appointments: 340 },
            { month: 'Jun', revenue: 148500, appointments: 326 },
          ],
          departmentDistribution: [
            { name: 'Cardiology', percentage: 32, patientCount: 474 },
            { name: 'Neurology', percentage: 24, patientCount: 355 },
            { name: 'Pediatrics', percentage: 20, patientCount: 296 },
            { name: 'Orthopedics', percentage: 16, patientCount: 237 },
            { name: 'Oncology & Others', percentage: 8, patientCount: 120 },
          ],
          appointmentStatuses: [
            { status: 'Confirmed', count: 184, color: '#0284c7' },
            { status: 'Completed', count: 96, color: '#10b981' },
            { status: 'Pending', count: 32, color: '#f59e0b' },
            { status: 'Cancelled', count: 14, color: '#ef4444' },
          ],
        },
      };
    }
  }
}

export const reportsService = new ReportsService();

class AuditLogsService extends BaseApiService {
  constructor() {
    super('/audit-logs', mockAuditLogs, 'AuditLog');
  }
}

export const auditLogsService = new AuditLogsService();

class SettingsService {
  constructor() {
    this.settings = { ...mockSettings };
  }

  async getSettings() {
    try {
      const response = await apiClient.get('/settings');
      return response;
    } catch (err) {
      return { success: true, data: this.settings };
    }
  }

  async updateSettings(newSettings) {
    try {
      const response = await apiClient.put('/settings', newSettings);
      return response;
    } catch (err) {
      this.settings = { ...this.settings, ...newSettings };
      return { success: true, data: this.settings, message: 'Settings updated successfully' };
    }
  }
}

export const settingsService = new SettingsService();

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
