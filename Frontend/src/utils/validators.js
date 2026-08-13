/**
 * Client-Side Validation Rules
 * UX layer for early feedback — paired with backend validation
 */

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidPhone = (phone) => {
  const digits = String(phone).replace(/\D/g, '');
  return digits.length >= 10;
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (value === undefined || value === null || String(value).trim() === '') {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateAppointmentForm = (formData) => {
  const errors = {};

  if (!formData.patientName?.trim()) {
    errors.patientName = 'Patient full name is required';
  }
  if (!formData.departmentId) {
    errors.departmentId = 'Please select a medical department';
  }
  if (!formData.doctorId) {
    errors.doctorId = 'Please select a doctor';
  }
  if (!formData.appointmentDate) {
    errors.appointmentDate = 'Please select an appointment date';
  } else {
    const selectedDate = new Date(formData.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.appointmentDate = 'Appointment date cannot be in the past';
    }
  }
  if (!formData.slot) {
    errors.slot = 'Please select a time slot';
  }
  if (!formData.reason?.trim()) {
    errors.reason = 'Please briefly state the reason for your visit';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateLoginForm = (formData) => {
  const errors = {};
  if (!formData.email?.trim()) {
    errors.email = 'Email address is required';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
