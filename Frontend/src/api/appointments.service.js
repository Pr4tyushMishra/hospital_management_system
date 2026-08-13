import BaseApiService from './BaseApiService';
import { mockAppointments } from './mockData';
import { ApiError } from '../core/AppError';

class AppointmentsService extends BaseApiService {
  constructor() {
    super('/appointments', mockAppointments, 'Appointment');
  }

  async updateStatus(id, status, notes = '') {
    try {
      const response = await this.patch(`${id}/status`, { status, notes });
      return response;
    } catch (error) {
      if (this.useMock) {
        const item = this.mockData.find((a) => a._id === id || a.id === id);
        if (item) {
          item.status = status;
          if (notes) item.notes = notes;
          return { success: true, data: item, message: `Appointment marked as ${status}` };
        }
        throw new ApiError('Appointment not found', 404);
      }
      throw error;
    }
  }

  async cancelAppointment(id, reason = '') {
    return this.updateStatus(id, 'cancelled', reason);
  }

  async getMyAppointments(patientId) {
    if (this.useMock) {
      // Return appointments for this patient
      const filtered = this.mockData.filter((a) => a.patientId?._id === 'pat_1' || a.patientId === 'pat_1' || a.patientName === 'Sarah Jenkins');
      return { success: true, data: filtered, meta: { total: filtered.length } };
    }
    return this.list({ patientId });
  }
}

export const appointmentsService = new AppointmentsService();
export default appointmentsService;
