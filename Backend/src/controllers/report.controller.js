import reportService from '../services/report.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class ReportController {
  getOverview = asyncHandler(async (req, res) => {
    const data = await reportService.getOverview();
    return ApiResponse.success(res, data, 'Overview analytics retrieved');
  });
}

export const reportController = new ReportController();
export default reportController;
