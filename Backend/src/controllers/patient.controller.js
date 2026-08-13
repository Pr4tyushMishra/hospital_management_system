import BaseController from './base.controller.js';
import patientService from '../services/patient.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { ROLES } from '../config/constants.js';
import { ForbiddenError } from '../utils/apiError.js';

export class PatientController extends BaseController {
  constructor() {
    super(patientService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.gender) {
      filter.gender = req.query.gender;
    }
    if (req.query.bloodGroup) {
      filter.bloodGroup = req.query.bloodGroup;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { patientId: { $regex: req.query.search, $options: 'i' } },
        { phone: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  getMyProfile = asyncHandler(async (req, res) => {
    const patient = await patientService.getByUserId(req.user.id);
    return ApiResponse.success(res, patient, 'Patient profile retrieved');
  });

  create = asyncHandler(async (req, res) => {
    const patient = await patientService.createPatientRecord(req.body);
    return ApiResponse.created(res, patient, 'Patient registered successfully');
  });

  update = asyncHandler(async (req, res) => {
    // If patient role, ensure they can only update their own record
    if (req.user.role === ROLES.PATIENT) {
      const patient = await patientService.findById(req.params.id);
      if (patient.userId.toString() !== req.user.id) {
        throw new ForbiddenError('You can only update your own patient record');
      }
    }

    const updated = await patientService.update(req.params.id, req.body);
    return ApiResponse.success(res, updated, 'Patient record updated successfully');
  });
}

export const patientController = new PatientController();
export default patientController;
