import BaseController from './base.controller.js';
import appointmentService from '../services/appointment.service.js';
import Patient from '../models/Patient.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { ROLES } from '../config/constants.js';

export class AppointmentController extends BaseController {
  constructor() {
    super(appointmentService);
  }

  buildFilter(req) {
    const filter = {};

    // Scoped filtering for Patient role
    if (req.user && req.user.role === ROLES.PATIENT) {
      // In getMyAppointments or filtered list
      filter.createdBy = req.user.id;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.doctorId) {
      filter.doctorId = req.query.doctorId;
    }
    if (req.query.patientId) {
      filter.patientId = req.query.patientId;
    }
    if (req.query.appointmentDate) {
      filter.appointmentDate = req.query.appointmentDate;
    }
    if (req.query.search) {
      filter.$or = [
        { patientName: { $regex: req.query.search, $options: 'i' } },
        { doctorName: { $regex: req.query.search, $options: 'i' } },
        { departmentName: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  getMyAppointments = asyncHandler(async (req, res) => {
    const patient = await Patient.findOne({ userId: req.user.id });
    if (!patient) {
      return ApiResponse.success(res, [], 'No appointments found for patient');
    }

    const { data, meta } = await appointmentService.find(
      { patientId: patient._id },
      req.query,
      []
    );
    return ApiResponse.paginated(res, data, meta, 'My appointments retrieved');
  });

  book = asyncHandler(async (req, res) => {
    const appointment = await appointmentService.bookAppointment(req.body, req.user);
    return ApiResponse.created(res, appointment, 'Appointment booked successfully');
  });

  updateStatus = asyncHandler(async (req, res) => {
    const { status, notes, cancellationReason } = req.body;
    const appointment = await appointmentService.updateStatus(
      req.params.id,
      status,
      notes,
      cancellationReason,
      req.user
    );
    return ApiResponse.success(res, appointment, `Appointment status updated to ${status}`);
  });

  cancel = asyncHandler(async (req, res) => {
    const { reason } = req.body;
    const appointment = await appointmentService.cancelAppointment(req.params.id, reason, req.user);
    return ApiResponse.success(res, appointment, 'Appointment cancelled successfully');
  });
}

export const appointmentController = new AppointmentController();
export default appointmentController;
