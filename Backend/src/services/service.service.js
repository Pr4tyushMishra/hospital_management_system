import BaseService from './base.service.js';
import Service from '../models/Service.js';

export class ServiceService extends BaseService {
  constructor() {
    super(Service, 'Clinical Service');
  }
}

export const serviceService = new ServiceService();
export default serviceService;
