export const ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  PATIENT: 'patient',
  DOCTOR: 'doctor',
});

export const ALL_ROLES = Object.values(ROLES);

export const PERMISSIONS = Object.freeze({
  MANAGE_PATIENTS: 'manage_patients',
  MANAGE_APPOINTMENTS: 'manage_appointments',
  MANAGE_BILLING: 'manage_billing',
  MANAGE_ENQUIRIES: 'manage_enquiries',
  MANAGE_CONTENT: 'manage_content',
  MANAGE_REPORTS: 'manage_reports',
});

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);

export const APPOINTMENT_STATUS = Object.freeze({
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
});

export const ALL_APPOINTMENT_STATUSES = Object.values(APPOINTMENT_STATUS);

export const INVOICE_STATUS = Object.freeze({
  UNPAID: 'unpaid',
  PAID: 'paid',
  PARTIALLY_PAID: 'partially_paid',
  REFUNDED: 'refunded',
});

export const ALL_INVOICE_STATUSES = Object.values(INVOICE_STATUS);

export const ENQUIRY_STATUS = Object.freeze({
  NEW: 'new',
  IN_PROGRESS: 'in_progress',
  RESPONDED: 'responded',
  CLOSED: 'closed',
});

export const ALL_ENQUIRY_STATUSES = Object.values(ENQUIRY_STATUS);

export const NOTIFICATION_TYPE = Object.freeze({
  APPOINTMENT: 'appointment',
  BILLING: 'billing',
  SYSTEM: 'system',
  GENERAL: 'general',
});

export const ALL_NOTIFICATION_TYPES = Object.values(NOTIFICATION_TYPE);

export const HTTP_STATUS = Object.freeze({
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
});
