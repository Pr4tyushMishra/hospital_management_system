import BaseService from './base.service.js';
import Invoice from '../models/Invoice.js';
import Patient from '../models/Patient.js';
import Notification from '../models/Notification.js';
import { NotFoundError } from '../utils/apiError.js';
import { INVOICE_STATUS, NOTIFICATION_TYPE } from '../config/constants.js';
import logger from '../utils/logger.js';

export class InvoiceService extends BaseService {
  constructor() {
    super(Invoice, 'Invoice');
  }

  async generateInvoice(data, generatedByUser = null) {
    const patient = await Patient.findById(data.patientId);
    if (!patient) {
      throw new NotFoundError('Patient');
    }

    const items = data.items || [];
    const subtotal = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const tax = data.tax !== undefined ? Number(data.tax) : Number((subtotal * 0.08).toFixed(2));
    const discount = data.discount !== undefined ? Number(data.discount) : 0;
    const total = Number((subtotal + tax - discount).toFixed(2));

    const invoiceCount = await Invoice.countDocuments();
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(invoiceCount + 1001).padStart(4, '0')}`;

    const invoice = new Invoice({
      invoiceNumber,
      patientId: patient._id,
      patientName: patient.name,
      appointmentId: data.appointmentId || null,
      items,
      subtotal,
      tax,
      discount,
      total,
      paymentStatus: data.paymentStatus || INVOICE_STATUS.UNPAID,
      paymentMethod: data.paymentMethod || 'Credit Card',
      paidAt: data.paymentStatus === INVOICE_STATUS.PAID ? new Date() : null,
      generatedBy: generatedByUser ? generatedByUser._id : null,
    });

    await invoice.save();

    // Notify patient
    try {
      if (patient.userId) {
        await Notification.create({
          userId: patient.userId,
          title: `New Medical Invoice ${invoiceNumber}`,
          message: `An invoice of $${total.toFixed(2)} has been generated for your medical records.`,
          type: NOTIFICATION_TYPE.BILLING,
          metadata: { invoiceId: invoice._id, total },
        });
      }
    } catch (err) {
      logger.warn('[InvoiceService] Invoice notification failed:', err.message);
    }

    return invoice;
  }

  async markAsPaid(invoiceId, paymentMethod = 'Online') {
    const invoice = await this.findById(invoiceId);
    invoice.paymentStatus = INVOICE_STATUS.PAID;
    invoice.paymentMethod = paymentMethod;
    invoice.paidAt = new Date();
    await invoice.save();

    return invoice;
  }
}

export const invoiceService = new InvoiceService();
export default invoiceService;
