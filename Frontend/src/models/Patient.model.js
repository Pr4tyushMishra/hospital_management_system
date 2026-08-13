/**
 * Patient Entity Model (OOP)
 */
export class PatientModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.userId = data.userId || null;
    this.patientId = data.patientId || `PAT-${Math.floor(1000 + Math.random() * 9000)}`;
    this.name = data.name || data.userId?.name || 'Unknown Patient';
    this.email = data.email || data.userId?.email || '';
    this.phone = data.phone || data.userId?.phone || '';
    this.dob = data.dob || data.DOB || '';
    this.gender = data.gender || 'male'; // male | female | other
    this.bloodGroup = data.bloodGroup || 'O+';
    this.address = data.address || '';
    this.emergencyContact = data.emergencyContact || { name: '', phone: '', relation: '' };
    this.status = data.status || 'active';
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
  }

  getAge() {
    if (!this.dob) return null;
    const birthDate = new Date(this.dob);
    const difference = Date.now() - birthDate.getTime();
    const ageDate = new Date(difference);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  }

  getFormattedBloodGroup() {
    return this.bloodGroup || 'N/A';
  }
}
