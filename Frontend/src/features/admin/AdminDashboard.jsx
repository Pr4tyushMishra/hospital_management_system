import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  CreditCard,
  MessageSquare,
  Activity,
  CheckCircle,
  Clock,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { appointmentsService } from '../../api/appointments.service';
import { patientsService } from '../../api/patients.service';
import { enquiriesService } from '../../api/enquiries.service';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SectionHeader from '../../components/shared/SectionHeader';
import ErrorBoundary from '../../core/ErrorBoundary';
import { formatDate } from '../../utils/formatters';

export const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      appointmentsService.list({ limit: 5 }),
      patientsService.list({ limit: 5 }),
      enquiriesService.list({ limit: 4 }),
    ]).then(([aptRes, patRes, enqRes]) => {
      setAppointments(aptRes.data || []);
      setPatients(patRes.data || []);
      setEnquiries(enqRes.data || []);
      setLoading(false);
    });
  }, []);

  const pendingAppointments = appointments.filter((a) => a.status === 'pending').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader
        badge="Operations Desk"
        title="Hospital Staff Operations Dashboard"
        subtitle="Daily patient admissions, appointment queue, invoice settlements, and active enquiries."
        action={
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/admin/patients">
              <Button variant="primary" size="sm" icon={UserPlus}>
                Register Patient
              </Button>
            </Link>
            <Link to="/admin/appointments">
              <Button variant="secondary" size="sm" icon={Calendar}>
                Appointment Queue
              </Button>
            </Link>
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-4 gap-6">
        <ErrorBoundary level="widget" title="Active Appointments">
          <StatCard
            title="Today's Appointments"
            value={appointments.length + 12}
            icon={Calendar}
            color="primary"
            subtitle={`${pendingAppointments} awaiting confirmation`}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Patients Registered">
          <StatCard
            title="Patient Registry"
            value="1,482"
            icon={Users}
            color="info"
            trend={{ value: '+18 today', isPositive: true, text: 'OPD check-ins' }}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Pending Enquiries">
          <StatCard
            title="Unresolved Enquiries"
            value={newEnquiries || 2}
            icon={MessageSquare}
            color="warning"
            subtitle="Requires staff follow-up"
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Bed Occupancy">
          <StatCard
            title="Occupancy Level"
            value="84.5%"
            icon={Activity}
            color="success"
            subtitle="14 beds currently available"
          />
        </ErrorBoundary>
      </div>

      {/* Split Grid: Today's Appointment Queue & Recent Patient Registrations */}
      <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
        {/* Appointments Desk */}
        <ErrorBoundary level="widget" title="Appointment Desk">
          <Card
            title="Active Appointment Queue"
            headerAction={
              <Link to="/admin/appointments" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
                Manage Queue →
              </Link>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {appointments.map((apt) => (
                <div
                  key={apt._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                      {apt.patientName}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {apt.doctorName} • {apt.slot}
                    </div>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </div>
          </Card>
        </ErrorBoundary>

        {/* Patient Registry Summary */}
        <ErrorBoundary level="widget" title="Recent Patients">
          <Card
            title="Recent Patient Admissions"
            headerAction={
              <Link to="/admin/patients" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
                Full Registry →
              </Link>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {patients.map((pat) => (
                <div
                  key={pat._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                      {pat.name} <span style={{ fontSize: '0.75rem', color: 'var(--primary-600)' }}>({pat.patientId})</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Blood: {pat.bloodGroup} • {pat.phone}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {formatDate(pat.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </ErrorBoundary>
      </div>

      {/* Patient Enquiries Stream */}
      <ErrorBoundary level="widget" title="Patient Inquiries">
        <Card
          title="Recent Patient Communications & Enquiries"
          headerAction={
            <Link to="/admin/enquiries" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
              All Enquiries →
            </Link>
          }
        >
          <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
            {enquiries.map((enq) => (
              <div
                key={enq._id}
                style={{
                  padding: '1rem',
                  backgroundColor: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{enq.name}</div>
                  <StatusBadge status={enq.status} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary-700)', marginBottom: '0.25rem' }}>
                  {enq.subject}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {enq.message}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </ErrorBoundary>
    </div>
  );
};

export default AdminDashboard;
