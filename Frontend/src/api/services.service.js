import BaseApiService from './BaseApiService';
import { mockServices } from './mockData';

class ServicesService extends BaseApiService {
  constructor() {
    super('/services', mockServices, 'HospitalService');
  }
}

export const servicesService = new ServicesService();
export default servicesService;
