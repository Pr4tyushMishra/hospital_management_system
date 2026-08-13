/**
 * Doctor Entity Model (OOP)
 */
export class DoctorModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.name = data.name || '';
    this.email = data.email || '';
    this.phone = data.phone || '';
    this.departmentId = data.departmentId || null;
    this.departmentName = data.departmentName || data.departmentId?.name || 'General Medicine';
    this.specialization = data.specialization || '';
    this.qualification = data.qualification || 'MBBS, MD';
    this.experience = data.experience || 5; // years
    this.consultationFee = Number(data.consultationFee) || 50;
    this.avatar = data.avatar || `https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80`;
    this.availability = Array.isArray(data.availability)
      ? data.availability
      : [
          { day: 'Monday', slots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'] },
          { day: 'Wednesday', slots: ['09:00 AM', '11:00 AM', '03:00 PM'] },
          { day: 'Friday', slots: ['10:00 AM', '01:00 PM', '05:00 PM'] },
        ];
    this.rating = data.rating || 4.9;
    this.status = data.status || 'active';
  }

  isAvailableOn(dayName) {
    return this.availability.some((a) => a.day.toLowerCase() === dayName.toLowerCase());
  }

  getSlotsForDay(dayName) {
    const found = this.availability.find((a) => a.day.toLowerCase() === dayName.toLowerCase());
    return found ? found.slots : [];
  }

  getFormattedFee() {
    return `$${this.consultationFee.toFixed(2)}`;
  }
}
