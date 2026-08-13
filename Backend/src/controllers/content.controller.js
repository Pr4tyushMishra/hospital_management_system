import contentService from '../services/content.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class ContentController {
  // Notices
  getNotices = asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const { data, meta } = await contentService.getNotices(filter, req.query);
    return ApiResponse.paginated(res, data, meta, 'Notices retrieved');
  });

  createNotice = asyncHandler(async (req, res) => {
    const notice = await contentService.createNotice(req.body);
    return ApiResponse.created(res, notice, 'Notice published');
  });

  updateNotice = asyncHandler(async (req, res) => {
    const notice = await contentService.updateNotice(req.params.id, req.body);
    return ApiResponse.success(res, notice, 'Notice updated');
  });

  deleteNotice = asyncHandler(async (req, res) => {
    await contentService.deleteNotice(req.params.id);
    return ApiResponse.success(res, null, 'Notice deleted');
  });

  // FAQs
  getFaqs = asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    const { data, meta } = await contentService.getFaqs(filter, req.query);
    return ApiResponse.paginated(res, data, meta, 'FAQs retrieved');
  });

  createFaq = asyncHandler(async (req, res) => {
    const faq = await contentService.createFaq(req.body);
    return ApiResponse.created(res, faq, 'FAQ created');
  });

  updateFaq = asyncHandler(async (req, res) => {
    const faq = await contentService.updateFaq(req.params.id, req.body);
    return ApiResponse.success(res, faq, 'FAQ updated');
  });

  deleteFaq = asyncHandler(async (req, res) => {
    await contentService.deleteFaq(req.params.id);
    return ApiResponse.success(res, null, 'FAQ deleted');
  });
}

export const contentController = new ContentController();
export default contentController;
