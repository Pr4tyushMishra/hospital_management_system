import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, XCircle, AlertTriangle, Eye, CheckCircle2 } from 'lucide-react';
import { appointmentsService } from '../../api/appointments.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SectionHeader from '../../components/shared/SectionHeader';
import Timeline from '../../components/shared/Timeline';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/shared/EmptyState';
import { formatDate } from '../../utils/formatters';

export const MyAppointments = () => {
  const { addToast } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingApt, setCancellingApt] = useState(null);
  const [cancellingLoading, setCancellingLoading] = useState(false);
  const [inspectApt, setInspectApt] = useState(null);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await appointmentsService.getMyAppointments();
      setAppointments(res.data || []);
    } catch (err) {
      addToast('Failed to load appointments', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancelAppointment = async () => {
    if (!cancellingApt) return;
    setCancellingLoading(true);
    try {
      await appointmentsService.cancelAppointment(cancellingApt._id, 'Cancelled by patient via portal');
      addToast('Appointment cancelled successfully', 'info');
      setCancellingApt(null);
      fetchAppointments();
    } catch (err) {
      addToast(err.message || 'Failed to cancel appointment', 'error');
    } finally {
      setCancellingLoading(false);
    }
  };

  return (
    <div>
      <SectionHeader
        badge="Appointments & History"
        title="My Medical Appointments"
        subtitle="Track real-time status of your outpatient consultations, review notes, or manage your schedule."
        action={
          <Link to="/patient/book">
            <Button variant="primary" icon={Calendar}>
              Book New Appointment
            </Button>
          </Link>
        }
      />

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Skeleton type="card" />
          <Skeleton type="card" />
        </div>
      ) : appointments.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No appointments scheduled"
          description="You do not have any recorded medical appointments."
          actionLabel="Book a Consultation"
          onAction={() => window.location.assign('/patient/book')}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {appointments.map((apt) => {
            const canCancel = apt.status === 'pending' || apt.status === 'confirmed';

            return (
              <Card key={apt._id} className="card-elevated">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-600)', textTransform: 'uppercase' }}>
                      {apt.departmentName}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', margin: '0.25rem 0' }}>{apt.doctorName}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={14} /> {formatDate(apt.appointmentDate)}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} /> {apt.slot}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <StatusBadge status={apt.status} />
                    <Button variant="ghost" size="sm" onClick={() => setInspectApt(apt)}>
                      <Eye size={16} /> Details
                    </Button>
                    {canCancel ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        style={{ color: 'var(--danger-600)' }}
                        onClick={() => setCancellingApt(apt)}
                      >
                        <XCircle size={16} /> Cancel
                      </Button>
                    ) : (
                      <span
                        title="Completed or already cancelled appointments cannot be modified."
                        style={{ fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'not-allowed' }}
                      >
                        (Locked)
                      </span>
                    )}
                  </div>
                </div>

                {/* Visual Timeline Bar */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                  <Timeline status={apt.status} />
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Detail Inspection Modal */}
      <Modal
        isOpen={Boolean(inspectApt)}
        onClose={() => setInspectApt(null)}
        title="Appointment Visit Details"
      >
        {inspectApt && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>{inspectApt.doctorName}</h3>
              <StatusBadge status={inspectApt.status} />
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Specialty:</span>
                <div style={{ fontWeight: 600 }}>{inspectApt.departmentName}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                <div style={{ fontWeight: 600 }}>{formatDate(inspectApt.appointmentDate)}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Time Slot:</span>
                <div style={{ fontWeight: 600 }}>{inspectApt.slot}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Invoice Record:</span>
                <div style={{ fontWeight: 600 }}>{inspectApt.invoiceId || 'Generated on completion'}</div>
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Reason for Visit:</span>
              <p style={{ margin: '4px 0 0', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                {inspectApt.reason || 'General health consultation'}
              </p>
            </div>

            {inspectApt.notes && (
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Clinical Instructions & Notes:</span>
                <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {inspectApt.notes}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <Button variant="secondary" onClick={() => setInspectApt(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Cancellation Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(cancellingApt)}
        onClose={() => setCancellingApt(null)}
        onConfirm={handleCancelAppointment}
        loading={cancellingLoading}
        title="Cancel Appointment Booking"
        message={`Are you sure you want to cancel your consultation with ${cancellingApt?.doctorName} scheduled for ${formatDate(cancellingApt?.appointmentDate)} at ${cancellingApt?.slot}? This slot will be released to other patients.`}
      />
    </div>
  );
};

export default MyAppointments;
