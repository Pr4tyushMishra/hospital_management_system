import BaseApiService from './BaseApiService';
import { mockEnquiries } from './mockData';

class EnquiriesService extends BaseApiService {
  constructor() {
    super('/enquiries', mockEnquiries, 'Enquiry');
  }

  async submitEnquiry(data) {
    return this.create({
      ...data,
      status: 'new',
    });
  }

  async updateEnquiryStatus(id, status) {
    return this.patch(id, { status });
  }
}

export const enquiriesService = new EnquiriesService();
export default enquiriesService;
