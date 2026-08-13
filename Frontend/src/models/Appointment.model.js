/**
 * Appointment Entity Model (OOP)
 */
export class AppointmentModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.patientId = data.patientId || null;
    this.patientName = data.patientName || data.patientId?.name || 'Patient';
    this.doctorId = data.doctorId || null;
    this.doctorName = data.doctorName || data.doctorId?.name || 'Doctor';
    this.departmentId = data.departmentId || null;
    this.departmentName = data.departmentName || data.departmentId?.name || 'General';
    this.appointmentDate = data.appointmentDate ? new Date(data.appointmentDate) : new Date();
    this.slot = data.slot || '10:00 AM';
    this.reason = data.reason || '';
    this.status = data.status || 'pending'; // pending | confirmed | completed | cancelled
    this.notes = data.notes || '';
    this.invoiceId = data.invoiceId || null;
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
  }

  isPending() {
    return this.status === 'pending';
  }

  isConfirmed() {
    return this.status === 'confirmed';
  }

  isCompleted() {
    return this.status === 'completed';
  }

  isCancelled() {
    return this.status === 'cancelled';
  }

  canCancel() {
    // Only pending or confirmed appointments can be cancelled
    return this.status === 'pending' || this.status === 'confirmed';
  }

  getStatusBadgeClass() {
    switch (this.status) {
      case 'confirmed':
        return 'badge-confirmed';
      case 'completed':
        return 'badge-completed';
      case 'cancelled':
        return 'badge-cancelled';
      case 'pending':
      default:
        return 'badge-pending';
    }
  }

  getFormattedDate() {
    return this.appointmentDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
}
