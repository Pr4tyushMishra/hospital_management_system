import BaseController from './base.controller.js';
import invoiceService from '../services/invoice.service.js';
import Patient from '../models/Patient.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { ROLES } from '../config/constants.js';

export class InvoiceController extends BaseController {
  constructor() {
    super(invoiceService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.paymentStatus) {
      filter.paymentStatus = req.query.paymentStatus;
    }
    if (req.query.patientId) {
      filter.patientId = req.query.patientId;
    }
    if (req.query.search) {
      filter.$or = [
        { patientName: { $regex: req.query.search, $options: 'i' } },
        { invoiceNumber: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  getMyInvoices = asyncHandler(async (req, res) => {
    const patient = await Patient.findOne({ userId: req.user.id });
    if (!patient) {
      return ApiResponse.success(res, [], 'No invoices found');
    }

    const { data, meta } = await invoiceService.find(
      { patientId: patient._id },
      req.query,
      []
    );
    return ApiResponse.paginated(res, data, meta, 'My invoices retrieved');
  });

  create = asyncHandler(async (req, res) => {
    const invoice = await invoiceService.generateInvoice(req.body, req.user);
    return ApiResponse.created(res, invoice, 'Invoice generated successfully');
  });

  markPaid = asyncHandler(async (req, res) => {
    const { paymentMethod } = req.body;
    const invoice = await invoiceService.markAsPaid(req.params.id, paymentMethod);
    return ApiResponse.success(res, invoice, 'Invoice marked as paid');
  });
}

export const invoiceController = new InvoiceController();
export default invoiceController;
