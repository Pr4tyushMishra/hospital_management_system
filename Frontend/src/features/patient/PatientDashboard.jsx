import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CreditCard,
  Bell,
  Stethoscope,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { appointmentsService } from '../../api/appointments.service';
import { invoicesService } from '../../api/invoices.service';
import { notificationsService } from '../../api/notifications.service';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SectionHeader from '../../components/shared/SectionHeader';
import Timeline from '../../components/shared/Timeline';
import ErrorBoundary from '../../core/ErrorBoundary';
import { formatDate, formatCurrency } from '../../utils/formatters';

export const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      appointmentsService.getMyAppointments(),
      invoicesService.getMyInvoices(),
      notificationsService.list({ limit: 3 }),
    ]).then(([aptRes, invRes, notRes]) => {
      setAppointments(aptRes.data || []);
      setInvoices(invRes.data || []);
      setNotifications(notRes.data || []);
      setLoading(false);
    });
  }, []);

  const upcomingAppointment = appointments.find(
    (a) => a.status === 'confirmed' || a.status === 'pending'
  );
  const unpaidInvoices = invoices.filter((i) => i.paymentStatus !== 'paid');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader
        badge="Patient Health Record"
        title={`Welcome, ${user?.name || 'Patient'}`}
        subtitle="Manage your upcoming clinical visits, diagnostic reports, and medical billing accounts."
        action={
          <Link to="/patient/book">
            <Button variant="primary" icon={Calendar}>
              Book New Appointment
            </Button>
          </Link>
        }
      />

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm-grid-cols-3 gap-6">
        <ErrorBoundary level="widget" title="Scheduled Visits">
          <StatCard
            title="Scheduled Visits"
            value={appointments.length}
            icon={Calendar}
            color="primary"
            subtitle={upcomingAppointment ? `Next: ${formatDate(upcomingAppointment.appointmentDate)}` : 'No upcoming visits'}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Pending Invoices">
          <StatCard
            title="Pending Invoices"
            value={unpaidInvoices.length}
            icon={CreditCard}
            color={unpaidInvoices.length > 0 ? 'warning' : 'success'}
            subtitle={unpaidInvoices.length > 0 ? 'Action required' : 'All accounts settled'}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Notifications">
          <StatCard
            title="Health Alerts"
            value={notifications.length}
            icon={Bell}
            color="info"
            subtitle="Clinical reminders"
          />
        </ErrorBoundary>
      </div>

      {/* Main Focus: Next Scheduled Visit + Status Lifecycle */}
      <div className="grid grid-cols-1 lg-grid-cols-3 gap-6">
        {/* Next Visit Card */}
        <div style={{ gridColumn: 'span 2' }}>
          <ErrorBoundary level="widget" title="Upcoming Visit">
            <Card title="Upcoming Appointment Status">
              {upcomingAppointment ? (
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      padding: '1.25rem',
                      backgroundColor: 'var(--primary-50)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--primary-200)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-700)', textTransform: 'uppercase' }}>
                        {upcomingAppointment.departmentName}
                      </div>
                      <h3 style={{ fontSize: '1.25rem', margin: '0.25rem 0' }}>
                        {upcomingAppointment.doctorName}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={14} /> {formatDate(upcomingAppointment.appointmentDate)}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={14} /> {upcomingAppointment.slot}
                        </span>
                      </div>
                    </div>
                    <div>
                      <StatusBadge status={upcomingAppointment.status} />
                    </div>
                  </div>

                  <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>Appointment Progression Tracker:</h4>
                  <Timeline status={upcomingAppointment.status} />

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                    <Link to="/patient/appointments">
                      <Button variant="secondary" size="sm">
                        Manage Booking & Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <CheckCircle2 size={40} color="var(--success-500)" style={{ margin: '0 auto 0.75rem' }} />
                  <h4 style={{ margin: 0, marginBottom: '0.25rem' }}>No pending consultations</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                    You have no scheduled outpatient appointments at this time.
                  </p>
                  <Link to="/patient/book">
                    <Button variant="primary" size="sm" icon={Calendar}>
                      Schedule a Visit
                    </Button>
                  </Link>
                </div>
              )}
            </Card>
          </ErrorBoundary>
        </div>

        {/* Quick Portal Shortcuts */}
        <div>
          <ErrorBoundary level="widget" title="Portal Quick Actions">
            <Card title="Quick Services">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link to="/patient/book" style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Calendar size={20} color="var(--primary-600)" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Book Consultation</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Choose doctor & slot</div>
                    </div>
                    <ArrowRight size={16} color="var(--text-muted)" />
                  </div>
                </Link>

                <Link to="/patient/doctors" style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Stethoscope size={20} color="var(--primary-600)" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Find a Physician</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Browse specialties</div>
                    </div>
                    <ArrowRight size={16} color="var(--text-muted)" />
                  </div>
                </Link>

                <Link to="/patient/billing" style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <CreditCard size={20} color="var(--primary-600)" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Invoices & Statements</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>View receipts & balance</div>
                    </div>
                    <ArrowRight size={16} color="var(--text-muted)" />
                  </div>
                </Link>
              </div>
            </Card>
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
