/**
 * Invoice Entity Model (OOP)
 */
export class InvoiceModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.invoiceNumber = data.invoiceNumber || `INV-${Math.floor(10000 + Math.random() * 90000)}`;
    this.patientId = data.patientId || null;
    this.patientName = data.patientName || data.patientId?.name || 'Patient';
    this.appointmentId = data.appointmentId || null;
    this.items = Array.isArray(data.items)
      ? data.items
      : [{ description: 'Consultation Fee', amount: 50 }];
    this.subtotal = Number(data.subtotal) || 50;
    this.tax = Number(data.tax) || 5;
    this.discount = Number(data.discount) || 0;
    this.total = Number(data.total) || 55;
    this.paymentStatus = data.paymentStatus || 'unpaid'; // unpaid | partial | paid
    this.paymentMethod = data.paymentMethod || 'Credit Card';
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
  }

  isPaid() {
    return this.paymentStatus === 'paid';
  }

  getStatusBadgeClass() {
    switch (this.paymentStatus) {
      case 'paid':
        return 'badge-paid';
      case 'partial':
        return 'badge-partial';
      case 'unpaid':
      default:
        return 'badge-unpaid';
    }
  }

  getFormattedTotal() {
    return `$${this.total.toFixed(2)}`;
  }
}
