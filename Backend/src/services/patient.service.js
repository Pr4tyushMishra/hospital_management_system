import BaseService from './base.service.js';
import Patient from '../models/Patient.js';
import User from '../models/User.js';
import { ConflictError, NotFoundError } from '../utils/apiError.js';
import { ROLES } from '../config/constants.js';

export class PatientService extends BaseService {
  constructor() {
    super(Patient, 'Patient');
  }

  async createPatientRecord(data) {
    let userId = data.userId;

    if (!userId) {
      // Check if user exists or create new user
      let user = await User.findOne({ email: data.email.toLowerCase() });
      if (!user) {
        user = new User({
          name: data.name,
          email: data.email.toLowerCase(),
          phone: data.phone || '',
          passwordHash: 'Patient@123456',
          role: ROLES.PATIENT,
        });
        await user.save();
      }
      userId = user._id;
    }

    const existingPatient = await Patient.findOne({ userId });
    if (existingPatient) {
      throw new ConflictError('Patient record already exists for this account');
    }

    const patientCount = await Patient.countDocuments();
    const patientId = `PT-${String(patientCount + 1001).padStart(4, '0')}`;

    const patient = new Patient({
      ...data,
      userId,
      patientId,
      email: data.email.toLowerCase(),
    });

    return patient.save();
  }

  async getByUserId(userId) {
    const patient = await Patient.findOne({ userId });
    if (!patient) {
      throw new NotFoundError('Patient profile');
    }
    return patient;
  }
}

export const patientService = new PatientService();
export default patientService;
