import BaseService from './base.service.js';
import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import Department from '../models/Department.js';
import Patient from '../models/Patient.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '../utils/apiError.js';
import { APPOINTMENT_STATUS, NOTIFICATION_TYPE, ROLES } from '../config/constants.js';
import logger from '../utils/logger.js';

export class AppointmentService extends BaseService {
  constructor() {
    super(Appointment, 'Appointment');
  }

  async bookAppointment(bookingData, currentUser = null) {
    // 1. Resolve Patient
    let patient;
    if (bookingData.patientId) {
      patient = await Patient.findById(bookingData.patientId);
    } else if (currentUser && currentUser.role === ROLES.PATIENT) {
      patient = await Patient.findOne({ userId: currentUser.id });
    } else if (bookingData.patientEmail) {
      // Guest or unregistered booking
      let user = await User.findOne({ email: bookingData.patientEmail.toLowerCase() });
      if (!user) {
        user = new User({
          name: bookingData.patientName || 'Patient',
          email: bookingData.patientEmail.toLowerCase(),
          phone: bookingData.patientPhone || '',
          passwordHash: 'Patient@123456',
          role: ROLES.PATIENT,
        });
        await user.save();
      }

      patient = await Patient.findOne({ userId: user._id });
      if (!patient) {
        const count = await Patient.countDocuments();
        patient = new Patient({
          userId: user._id,
          patientId: `PT-${String(count + 1001).padStart(4, '0')}`,
          name: user.name,
          email: user.email,
          phone: user.phone,
        });
        await patient.save();
      }
    }

    if (!patient) {
      throw new BadRequestError('Patient profile could not be identified or created');
    }

    // 2. Validate Doctor and Department
    const doctor = await Doctor.findById(bookingData.doctorId);
    if (!doctor || doctor.status !== 'active') {
      throw new NotFoundError('Active physician');
    }

    const department = await Department.findById(bookingData.departmentId || doctor.departmentId);
    if (!department || department.status !== 'active') {
      throw new NotFoundError('Clinical department');
    }

    // 3. Concurrency / Duplicate-Booking Check
    const existing = await Appointment.findOne({
      doctorId: doctor._id,
      appointmentDate: bookingData.appointmentDate,
      slot: bookingData.slot,
      status: { $in: [APPOINTMENT_STATUS.PENDING, APPOINTMENT_STATUS.CONFIRMED] },
    });

    if (existing) {
      throw new ConflictError(
        `Doctor ${doctor.name} already has an active appointment scheduled on ${bookingData.appointmentDate} at ${bookingData.slot}. Please choose another slot.`
      );
    }

    // 4. Create appointment
    const appointment = new Appointment({
      patientId: patient._id,
      patientName: patient.name,
      doctorId: doctor._id,
      doctorName: doctor.name,
      departmentId: department._id,
      departmentName: department.name,
      appointmentDate: bookingData.appointmentDate,
      slot: bookingData.slot,
      reason: bookingData.reason || 'General Consultation',
      status: APPOINTMENT_STATUS.PENDING,
      createdBy: currentUser ? currentUser._id : null,
    });

    await appointment.save();

    // 5. Dispatch notification to patient (defensive)
    try {
      if (patient.userId) {
        await Notification.create({
          userId: patient.userId,
          title: 'Appointment Request Submitted',
          message: `Your appointment request with ${doctor.name} for ${appointment.appointmentDate} at ${appointment.slot} has been received.`,
          type: NOTIFICATION_TYPE.APPOINTMENT,
          metadata: { appointmentId: appointment._id },
        });
      }
    } catch (err) {
      logger.warn('[AppointmentService] Notification creation failed:', err.message);
    }

    return appointment;
  }

  async updateStatus(appointmentId, newStatus, notes = '', cancellationReason = '', actorUser = null) {
    const appointment = await this.findById(appointmentId);
    const currentStatus = appointment.status;

    // State machine transitions:
    // pending -> confirmed, cancelled
    // confirmed -> completed, cancelled
    // completed -> (terminal)
    // cancelled -> (terminal)
    if (currentStatus === APPOINTMENT_STATUS.COMPLETED || currentStatus === APPOINTMENT_STATUS.CANCELLED) {
      throw new BadRequestError(
        `Cannot change status of an appointment that is already ${currentStatus}`
      );
    }

    if (newStatus === APPOINTMENT_STATUS.CONFIRMED && currentStatus !== APPOINTMENT_STATUS.PENDING) {
      throw new BadRequestError(`Cannot confirm an appointment that is currently ${currentStatus}`);
    }

    if (newStatus === APPOINTMENT_STATUS.COMPLETED && currentStatus !== APPOINTMENT_STATUS.CONFIRMED) {
      throw new BadRequestError(
        `Cannot complete an appointment that has not been confirmed yet (current: ${currentStatus})`
      );
    }

    appointment.status = newStatus;
    if (notes) appointment.notes = notes;
    if (cancellationReason) {
      appointment.cancellationReason = cancellationReason;
      appointment.cancelledBy = actorUser ? actorUser._id : null;
    }

    await appointment.save();

    // Notify patient
    try {
      const patient = await Patient.findById(appointment.patientId);
      if (patient && patient.userId) {
        await Notification.create({
          userId: patient.userId,
          title: `Appointment ${newStatus.toUpperCase()}`,
          message: `Your appointment with ${appointment.doctorName} on ${appointment.appointmentDate} is now ${newStatus}.`,
          type: NOTIFICATION_TYPE.APPOINTMENT,
          metadata: { appointmentId: appointment._id, status: newStatus },
        });
      }
    } catch (err) {
      logger.warn('[AppointmentService] Status notification failed:', err.message);
    }

    return appointment;
  }

  async cancelAppointment(appointmentId, reason, actorUser) {
    const appointment = await this.findById(appointmentId);

    // If patient actor, verify ownership
    if (actorUser.role === ROLES.PATIENT) {
      const patient = await Patient.findOne({ userId: actorUser.id });
      if (!patient || appointment.patientId.toString() !== patient._id.toString()) {
        throw new ForbiddenError('You are only authorized to cancel your own appointments');
      }
    }

    return this.updateStatus(
      appointmentId,
      APPOINTMENT_STATUS.CANCELLED,
      '',
      reason || 'Cancelled by user',
      actorUser
    );
  }
}

export const appointmentService = new AppointmentService();
export default appointmentService;
