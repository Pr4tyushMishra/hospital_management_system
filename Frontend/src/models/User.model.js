/**
 * User Entity Model (OOP)
 */
export class UserModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.name = data.name || '';
    this.email = data.email || '';
    this.phone = data.phone || '';
    this.role = data.role || 'patient'; // super_admin | admin | patient | doctor
    this.permissions = Array.isArray(data.permissions) ? data.permissions : [];
    this.status = data.status || 'active'; // active | inactive
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
  }

  isSuperAdmin() {
    return this.role === 'super_admin';
  }

  isAdmin() {
    return this.role === 'admin' || this.role === 'super_admin';
  }

  isPatient() {
    return this.role === 'patient';
  }

  isActive() {
    return this.status === 'active';
  }

  hasPermission(permission) {
    if (this.isSuperAdmin()) return true;
    return this.permissions.includes(permission);
  }

  getInitials() {
    if (!this.name) return 'U';
    return this.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }

  getRoleBadgeColor() {
    switch (this.role) {
      case 'super_admin':
        return 'badge-role-super_admin';
      case 'admin':
        return 'badge-role-admin';
      case 'doctor':
        return 'badge-confirmed';
      default:
        return 'badge-role-patient';
    }
  }

  getFormattedRole() {
    switch (this.role) {
      case 'super_admin':
        return 'Super Admin';
      case 'admin':
        return 'Admin / Staff';
      case 'doctor':
        return 'Doctor';
      default:
        return 'Patient';
    }
  }
}
