import mongoose from 'mongoose';
import { ALL_APPOINTMENT_STATUSES, APPOINTMENT_STATUS } from '../config/constants.js';

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Patient reference is required'],
      index: true,
    },
    patientName: {
      type: String,
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor reference is required'],
      index: true,
    },
    doctorName: {
      type: String,
      required: true,
    },
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      required: true,
    },
    departmentName: {
      type: String,
      required: true,
    },
    appointmentDate: {
      type: String, // Format: YYYY-MM-DD
      required: [true, 'Appointment date is required'],
      index: true,
    },
    slot: {
      type: String, // Format: '09:00 AM'
      required: [true, 'Appointment time slot is required'],
    },
    reason: {
      type: String,
      default: 'Routine Consultation',
    },
    notes: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ALL_APPOINTMENT_STATUSES,
      default: APPOINTMENT_STATUS.PENDING,
      index: true,
    },
    cancellationReason: {
      type: String,
      default: '',
    },
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    invoiceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Invoice',
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Compound index to prevent double bookings on the same doctor/date/slot
appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, slot: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: [APPOINTMENT_STATUS.PENDING, APPOINTMENT_STATUS.CONFIRMED] },
    },
  }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;
