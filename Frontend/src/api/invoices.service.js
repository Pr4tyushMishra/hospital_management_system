import BaseApiService from './BaseApiService';
import { mockInvoices } from './mockData';

class InvoicesService extends BaseApiService {
  constructor() {
    super('/invoices', mockInvoices, 'Invoice');
  }

  async markAsPaid(id, paymentMethod = 'Credit Card') {
    return this.patch(id, { paymentStatus: 'paid', paymentMethod });
  }

  async getMyInvoices(patientId) {
    if (this.useMock) {
      const filtered = this.mockData.filter((i) => i.patientId?._id === 'pat_1' || i.patientName === 'Sarah Jenkins');
      return { success: true, data: filtered, meta: { total: filtered.length } };
    }
    return this.list({ patientId });
  }
}

export const invoicesService = new InvoicesService();
export default invoicesService;
