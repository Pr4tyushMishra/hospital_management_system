import BaseApiService from './BaseApiService';
import { mockNotices, mockFaqs } from './mockData';

class ContentService {
  constructor() {
    this.noticesService = new BaseApiService('/content/notices', mockNotices, 'Notice');
    this.faqsService = new BaseApiService('/content/faqs', mockFaqs, 'FAQ');
  }

  async getNotices(params) {
    return this.noticesService.list(params);
  }

  async createNotice(data) {
    return this.noticesService.create(data);
  }

  async deleteNotice(id) {
    return this.noticesService.delete(id);
  }

  async getFaqs(params) {
    return this.faqsService.list(params);
  }

  async createFaq(data) {
    return this.faqsService.create(data);
  }

  async deleteFaq(id) {
    return this.faqsService.delete(id);
  }
}

export const contentService = new ContentService();
export default contentService;
