/**
 * Department Entity Model (OOP)
 */
export class DepartmentModel {
  constructor(data = {}) {
    this.id = data._id || data.id || '';
    this.name = data.name || '';
    this.description = data.description || '';
    this.icon = data.icon || 'Activity';
    this.headOfDepartment = data.headOfDepartment || 'Dr. Specialist';
    this.doctorsCount = data.doctorsCount || 4;
    this.status = data.status || 'active';
    this.image = data.image || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80';
  }

  isActive() {
    return this.status === 'active';
  }
}
