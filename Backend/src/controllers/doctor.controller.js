import BaseController from './base.controller.js';
import doctorService from '../services/doctor.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class DoctorController extends BaseController {
  constructor() {
    super(doctorService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.departmentId) {
      filter.departmentId = req.query.departmentId;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { specialization: { $regex: req.query.search, $options: 'i' } },
        { departmentName: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  getSlots = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ success: false, message: 'Date parameter (YYYY-MM-DD) is required' });
    }
    const slotsData = await doctorService.getAvailableSlots(id, date);
    return ApiResponse.success(res, slotsData, 'Available slots calculated successfully');
  });
}

export const doctorController = new DoctorController();
export default doctorController;
