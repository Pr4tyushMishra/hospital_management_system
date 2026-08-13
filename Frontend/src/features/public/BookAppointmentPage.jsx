import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle2, User, Stethoscope, Building2, AlertCircle } from 'lucide-react';
import { departmentsService } from '../../api/departments.service';
import { doctorsService } from '../../api/doctors.service';
import { appointmentsService } from '../../api/appointments.service';
import { validateAppointmentForm } from '../../utils/validators';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';

export const BookAppointmentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);

  const [formData, setFormData] = useState({
    patientName: user?.name || '',
    patientEmail: user?.email || '',
    patientPhone: user?.phone || '',
    departmentId: searchParams.get('department') || '',
    doctorId: searchParams.get('doctor') || '',
    appointmentDate: '',
    slot: '',
    reason: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);

  // Load departments
  useEffect(() => {
    departmentsService.list().then((res) => setDepartments(res.data || []));
  }, []);

  // Load doctors based on selected department
  useEffect(() => {
    if (formData.departmentId) {
      doctorsService.getByDepartment(formData.departmentId).then((res) => {
        setDoctors(res.data || []);
      });
    } else {
      doctorsService.list().then((res) => setDoctors(res.data || []));
    }
  }, [formData.departmentId]);

  // Update selected doctor object & slots
  useEffect(() => {
    if (formData.doctorId) {
      const doc = doctors.find((d) => d._id === formData.doctorId);
      setSelectedDoctor(doc || null);
    } else {
      setSelectedDoctor(null);
    }
  }, [formData.doctorId, doctors]);

  // Recalculate available slots when appointmentDate or doctor changes
  useEffect(() => {
    if (selectedDoctor && formData.appointmentDate) {
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const chosenDay = dayNames[new Date(formData.appointmentDate).getDay()];
      const slots = selectedDoctor.getSlotsForDay ? selectedDoctor.getSlotsForDay(chosenDay) : ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'];
      setAvailableSlots(slots.length > 0 ? slots : ['09:00 AM', '11:00 AM', '03:00 PM']);
    } else {
      setAvailableSlots([]);
    }
  }, [selectedDoctor, formData.appointmentDate]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateAppointmentForm(formData);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      addToast('Please complete all required appointment fields correctly.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const selectedDept = departments.find((d) => d._id === formData.departmentId);
      const payload = {
        patientName: formData.patientName,
        patientEmail: formData.patientEmail,
        patientPhone: formData.patientPhone,
        departmentId: formData.departmentId,
        departmentName: selectedDept?.name || 'General',
        doctorId: formData.doctorId,
        doctorName: selectedDoctor?.name || 'Assigned Physician',
        appointmentDate: formData.appointmentDate,
        slot: formData.slot,
        reason: formData.reason,
        status: 'pending',
      };

      const res = await appointmentsService.create(payload);
      setSuccessBooking(res.data);
      addToast('Appointment requested successfully!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to submit appointment request.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* Banner */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <SectionHeader
            centered
            badge="Online OPD Scheduling"
            title="Book Your Hospital Appointment"
            subtitle="Choose your medical department, physician, and preferred time slot for rapid outpatient care."
          />
        </div>
      </section>

      {/* Booking Form Container */}
      <div className="container" style={{ maxWidth: '860px' }}>
        <Card className="card-elevated">
          <form onSubmit={handleSubmit}>
            {/* 1. Patient Demographics */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <User size={20} color="var(--primary-600)" /> 1. Patient Information
              </h3>
              <div className="grid grid-cols-1 md-grid-cols-3 gap-4">
                <Input
                  label="Patient Full Name"
                  required
                  value={formData.patientName}
                  onChange={(e) => handleChange('patientName', e.target.value)}
                  placeholder="e.g. Johnathan Doe"
                  error={formErrors.patientName}
                />
                <Input
                  label="Email Address"
                  type="email"
                  required
                  value={formData.patientEmail}
                  onChange={(e) => handleChange('patientEmail', e.target.value)}
                  placeholder="john@example.com"
                />
                <Input
                  label="Contact Phone"
                  required
                  value={formData.patientPhone}
                  onChange={(e) => handleChange('patientPhone', e.target.value)}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            {/* 2. Department & Doctor Selection */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <Building2 size={20} color="var(--primary-600)" /> 2. Department & Physician
              </h3>
              <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
                <Select
                  label="Medical Department"
                  required
                  value={formData.departmentId}
                  onChange={(e) => {
                    handleChange('departmentId', e.target.value);
                    handleChange('doctorId', '');
                  }}
                  options={departments.map((d) => ({ value: d._id, label: d.name }))}
                  placeholder="Select specialty department"
                  error={formErrors.departmentId}
                />
                <Select
                  label="Consulting Doctor"
                  required
                  value={formData.doctorId}
                  onChange={(e) => handleChange('doctorId', e.target.value)}
                  options={doctors.map((doc) => ({
                    value: doc._id,
                    label: `${doc.name} (${doc.specialization} — $${doc.consultationFee})`,
                  }))}
                  placeholder="Choose doctor"
                  error={formErrors.doctorId}
                />
              </div>
            </div>

            {/* 3. Schedule & Slot Selection */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <Clock size={20} color="var(--primary-600)" /> 3. Select Date & Open Time Slot
              </h3>
              <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
                <Input
                  label="Appointment Date"
                  type="date"
                  required
                  value={formData.appointmentDate}
                  onChange={(e) => handleChange('appointmentDate', e.target.value)}
                  error={formErrors.appointmentDate}
                  min={new Date().toISOString().split('T')[0]}
                />

                <div className="form-group">
                  <label className="form-label">
                    Available Time Slot <span className="required">*</span>
                  </label>
                  {availableSlots.length === 0 ? (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '0.65rem 0' }}>
                      {formData.appointmentDate && formData.doctorId
                        ? 'Loading slot availability...'
                        : 'Select doctor and date to view slots'}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                      {availableSlots.map((slot) => {
                        const isSelected = formData.slot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleChange('slot', slot)}
                            style={{
                              padding: '0.45rem 0.85rem',
                              borderRadius: 'var(--radius-md)',
                              border: isSelected
                                ? '2px solid var(--primary-600)'
                                : '1px solid var(--border-subtle)',
                              backgroundColor: isSelected
                                ? 'var(--primary-50)'
                                : 'var(--bg-surface)',
                              color: isSelected
                                ? 'var(--primary-700)'
                                : 'var(--text-primary)',
                              fontWeight: isSelected ? 700 : 500,
                              fontSize: '0.85rem',
                              cursor: 'pointer',
                              transition: 'all var(--transition-fast)',
                            }}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {formErrors.slot && <div className="form-error">{formErrors.slot}</div>}
                </div>
              </div>
            </div>

            {/* 4. Reason for Visit */}
            <div style={{ marginBottom: '2.5rem' }}>
              <Textarea
                label="Reason for Visit / Symptoms"
                required
                rows={3}
                value={formData.reason}
                onChange={(e) => handleChange('reason', e.target.value)}
                placeholder="Briefly describe your symptoms or medical concern..."
                error={formErrors.reason}
              />
            </div>

            {/* Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
              <Button type="submit" variant="primary" size="lg" loading={submitting} icon={Calendar}>
                Confirm & Request Booking
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={Boolean(successBooking)}
        onClose={() => {
          setSuccessBooking(null);
          navigate('/patient/appointments');
        }}
        title="Appointment Request Received"
      >
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--success-50)',
              color: 'var(--success-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem',
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Your Slot is Registered!</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '1.5rem' }}>
            We have registered your appointment with <strong>{successBooking?.doctorName}</strong> on{' '}
            <strong>{successBooking?.appointmentDate ? new Date(successBooking.appointmentDate).toDateString() : ''} at {successBooking?.slot}</strong>.
          </p>

          <div
            style={{
              backgroundColor: 'var(--bg-subtle)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            <div>• Status: <strong style={{ color: 'var(--warning-600)' }}>Pending Clinical Confirmation</strong></div>
            <div style={{ marginTop: '4px' }}>• Department: {successBooking?.departmentName}</div>
            <div style={{ marginTop: '4px' }}>• An SMS & email reminder will be dispatched prior to your visit.</div>
          </div>

          <Button
            variant="primary"
            style={{ width: '100%' }}
            onClick={() => {
              setSuccessBooking(null);
              navigate('/patient/appointments');
            }}
          >
            View in Patient Dashboard
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default BookAppointmentPage;
