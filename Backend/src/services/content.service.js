import Notice from '../models/Notice.js';
import Faq from '../models/Faq.js';
import { NotFoundError } from '../utils/apiError.js';
import { PaginationHelper } from '../utils/pagination.js';

export class ContentService {
  // Notices
  async getNotices(filter = {}, query = {}) {
    const { page, limit, skip, sort } = PaginationHelper.parse(query);
    const [data, total] = await Promise.all([
      Notice.find(filter).sort(sort).skip(skip).limit(limit),
      Notice.countDocuments(filter),
    ]);
    const meta = PaginationHelper.getMeta(total, page, limit);
    return { data, meta };
  }

  async createNotice(data) {
    const notice = new Notice(data);
    return notice.save();
  }

  async updateNotice(id, data) {
    const notice = await Notice.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!notice) throw new NotFoundError('Notice');
    return notice;
  }

  async deleteNotice(id) {
    const notice = await Notice.findByIdAndDelete(id);
    if (!notice) throw new NotFoundError('Notice');
    return notice;
  }

  // FAQs
  async getFaqs(filter = {}, query = {}) {
    const { page, limit, skip, sort } = PaginationHelper.parse(query);
    const [data, total] = await Promise.all([
      Faq.find(filter).sort(sort).skip(skip).limit(limit),
      Faq.countDocuments(filter),
    ]);
    const meta = PaginationHelper.getMeta(total, page, limit);
    return { data, meta };
  }

  async createFaq(data) {
    const faq = new Faq(data);
    return faq.save();
  }

  async updateFaq(id, data) {
    const faq = await Faq.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!faq) throw new NotFoundError('FAQ');
    return faq;
  }

  async deleteFaq(id) {
    const faq = await Faq.findByIdAndDelete(id);
    if (!faq) throw new NotFoundError('FAQ');
    return faq;
  }
}

export const contentService = new ContentService();
export default contentService;
