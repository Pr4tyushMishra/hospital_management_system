import BaseController from './base.controller.js';
import enquiryService from '../services/enquiry.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class EnquiryController extends BaseController {
  constructor() {
    super(enquiryService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { subject: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  respond = asyncHandler(async (req, res) => {
    const { status, responseNotes, assignedTo } = req.body;
    const enquiry = await enquiryService.respond(
      req.params.id,
      status,
      responseNotes,
      assignedTo || req.user.id
    );
    return ApiResponse.success(res, enquiry, 'Enquiry responded successfully');
  });
}

export const enquiryController = new EnquiryController();
export default enquiryController;
