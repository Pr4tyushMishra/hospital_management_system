import BaseService from './base.service.js';
import Enquiry from '../models/Enquiry.js';

export class EnquiryService extends BaseService {
  constructor() {
    super(Enquiry, 'Enquiry');
  }

  async respond(id, status, responseNotes = '', assignedTo = null) {
    const updateData = { status };
    if (responseNotes) updateData.responseNotes = responseNotes;
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (status === 'responded' || status === 'closed') {
      updateData.respondedAt = new Date();
    }

    return this.update(id, updateData);
  }
}

export const enquiryService = new EnquiryService();
export default enquiryService;
