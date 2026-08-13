import BaseService from './base.service.js';
import Doctor from '../models/Doctor.js';
import Department from '../models/Department.js';
import Appointment from '../models/Appointment.js';
import { NotFoundError } from '../utils/apiError.js';
import { APPOINTMENT_STATUS } from '../config/constants.js';

export class DoctorService extends BaseService {
  constructor() {
    super(Doctor, 'Doctor');
  }

  async create(data) {
    if (data.departmentId) {
      const dept = await Department.findById(data.departmentId);
      if (dept) {
        data.departmentName = dept.name;
        await Department.findByIdAndUpdate(dept._id, { $inc: { doctorCount: 1 } });
      }
    }
    return super.create(data);
  }

  async getAvailableSlots(doctorId, date) {
    const doctor = await this.findById(doctorId);
    if (!doctor || doctor.status !== 'active') {
      throw new NotFoundError('Doctor');
    }

    // Determine day of the week for date (YYYY-MM-DD)
    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(Date.UTC(year, month - 1, day));
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const targetDay = dayNames[dateObj.getUTCDay()];

    // Find shift config for that day
    const dayShift = doctor.availability.find((a) => a.day.toLowerCase() === targetDay.toLowerCase());
    const allSlots = dayShift ? dayShift.slots : [];

    // Find booked slots for this doctor on this date
    const bookedAppointments = await Appointment.find({
      doctorId,
      appointmentDate: date,
      status: { $in: [APPOINTMENT_STATUS.PENDING, APPOINTMENT_STATUS.CONFIRMED] },
    }).select('slot');

    const bookedSlots = bookedAppointments.map((a) => a.slot);

    // Compute available slots
    const availableSlots = allSlots.map((slot) => ({
      slot,
      isAvailable: !bookedSlots.includes(slot),
    }));

    return {
      doctorId,
      doctorName: doctor.name,
      date,
      day: targetDay,
      consultationFee: doctor.consultationFee,
      slots: availableSlots,
    };
  }
}

export const doctorService = new DoctorService();
export default doctorService;
