export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  PATIENT: 'patient',
  DOCTOR: 'doctor',
};

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const PAYMENT_STATUS = {
  UNPAID: 'unpaid',
  PARTIAL: 'partial',
  PAID: 'paid',
};

export const ROUTES = {
  // Public
  HOME: '/',
  ABOUT: '/about',
  DEPARTMENTS: '/departments',
  DEPARTMENT_DETAIL: '/departments/:id',
  DOCTORS: '/doctors',
  DOCTOR_DETAIL: '/doctors/:id',
  SERVICES: '/services',
  BOOK_APPOINTMENT: '/appointment',
  CONTACT: '/contact',
  FAQ: '/faq',
  NOTICES: '/notices',
  PRIVACY: '/privacy',
  TERMS: '/terms',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  UNAUTHORIZED: '/unauthorized',

  // Super Admin
  SUPER_ADMIN: {
    DASHBOARD: '/super-admin',
    ADMINS: '/super-admin/admins',
    USERS: '/super-admin/users',
    PERMISSIONS: '/super-admin/permissions',
    DEPARTMENTS: '/super-admin/departments',
    DOCTORS: '/super-admin/doctors',
    SERVICES: '/super-admin/services',
    APPOINTMENTS: '/super-admin/appointments',
    INVOICES: '/super-admin/invoices',
    CONTENT: '/super-admin/content',
    REPORTS: '/super-admin/reports',
    AUDIT: '/super-admin/audit',
    SETTINGS: '/super-admin/settings',
  },

  // Admin / Staff
  ADMIN: {
    DASHBOARD: '/admin',
    PATIENTS: '/admin/patients',
    DOCTORS: '/admin/doctors',
    APPOINTMENTS: '/admin/appointments',
    BILLING: '/admin/billing',
    ENQUIRIES: '/admin/enquiries',
    REPORTS: '/admin/reports',
    PROFILE: '/admin/profile',
  },

  // Patient
  PATIENT: {
    DASHBOARD: '/patient',
    DOCTORS: '/patient/doctors',
    BOOK: '/patient/book',
    APPOINTMENTS: '/patient/appointments',
    BILLING: '/patient/billing',
    NOTIFICATIONS: '/patient/notifications',
    PROFILE: '/patient/profile',
    SETTINGS: '/patient/settings',
  },
};
