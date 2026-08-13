import BaseApiService from './BaseApiService';
import { mockPatients } from './mockData';

class PatientsService extends BaseApiService {
  constructor() {
    super('/patients', mockPatients, 'Patient');
  }

  async getMyProfile() {
    try {
      const response = await this.list({ limit: 1 });
      return {
        success: true,
        data: response.data?.[0] || this.mockData[0],
      };
    } catch (error) {
      if (this.useMock) {
        return { success: true, data: this.mockData[0] };
      }
      throw error;
    }
  }
}

export const patientsService = new PatientsService();
export default patientsService;
