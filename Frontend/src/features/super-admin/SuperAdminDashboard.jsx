import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Stethoscope,
  Calendar,
  DollarSign,
  TrendingUp,
  Activity,
  ShieldCheck,
  Clock,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { reportsService } from '../../api/reports.service';
import { appointmentsService } from '../../api/appointments.service';
import { auditLogsService } from '../../api/audit.service';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/shared/StatusBadge';
import SectionHeader from '../../components/shared/SectionHeader';
import ErrorBoundary from '../../core/ErrorBoundary';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

export const SuperAdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentLogs, setRecentLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      reportsService.getOverview(),
      appointmentsService.list({ limit: 5 }),
      auditLogsService.list({ limit: 4 }),
    ]).then(([repRes, aptRes, logRes]) => {
      setOverview(repRes.data);
      setRecentAppointments(aptRes.data || []);
      setRecentLogs(logRes.data || []);
      setLoading(false);
    });
  }, []);

  const kpis = overview?.kpi || {
    totalPatients: 1482,
    totalDoctors: 48,
    totalAppointments: 326,
    totalRevenue: 148500,
    bedOccupancyRate: 84.5,
    satisfactionRate: 98.2,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader
        badge="Executive Overview"
        title="Super Admin Control Center"
        subtitle="Real-time clinical hospital KPIs, operational volume, and system governance."
        action={
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/super-admin/admins">
              <Button variant="primary" icon={UserPlus} size="sm">
                Add Staff Member
              </Button>
            </Link>
            <Link to="/super-admin/reports">
              <Button variant="secondary" size="sm">
                Full Analytics
              </Button>
            </Link>
          </div>
        }
      />

      {/* KPI Cards Grid with Individual Error Boundaries */}
      <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-4 gap-6">
        <ErrorBoundary level="widget" title="Total Revenue">
          <StatCard
            title="Total Hospital Revenue"
            value={formatCurrency(kpis.totalRevenue)}
            icon={DollarSign}
            color="success"
            trend={{ value: '+14.2%', isPositive: true, text: 'vs last month' }}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Total Patients">
          <StatCard
            title="Registered Patients"
            value={kpis.totalPatients}
            icon={Users}
            color="primary"
            trend={{ value: '+8.4%', isPositive: true, text: 'new registrations' }}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Total Appointments">
          <StatCard
            title="Active Appointments"
            value={kpis.totalAppointments}
            icon={Calendar}
            color="info"
            subtitle={`${kpis.pendingAppointments || 18} awaiting review`}
          />
        </ErrorBoundary>

        <ErrorBoundary level="widget" title="Bed Occupancy">
          <StatCard
            title="Bed Occupancy Rate"
            value={`${kpis.bedOccupancyRate}%`}
            icon={Activity}
            color="warning"
            subtitle="ICU & Inpatient Pavilions"
          />
        </ErrorBoundary>
      </div>

      {/* Visual Analytics & Breakdown */}
      <div className="grid grid-cols-1 lg-grid-cols-3 gap-6">
        {/* Left: Department Distribution Bar Breakdown */}
        <div style={{ gridColumn: 'span 2' }}>
          <ErrorBoundary level="widget" title="Department Volume">
            <Card title="Patient Volume by Clinical Specialty">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {overview?.departmentDistribution?.map((dept) => (
                  <div key={dept.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                      <span>{dept.name}</span>
                      <span>{dept.patientCount} patients ({dept.percentage}%)</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${dept.percentage}%`,
                          height: '100%',
                          background: 'var(--primary-gradient)',
                          borderRadius: 'var(--radius-full)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </ErrorBoundary>
        </div>

        {/* Right: Appointment Status Breakdown */}
        <div>
          <ErrorBoundary level="widget" title="Appointment Statuses">
            <Card title="Appointment Status Distribution">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {overview?.appointmentStatuses?.map((st) => (
                  <div
                    key={st.status}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: st.color }} />
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{st.status}</span>
                    </div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>{st.count}</span>
                  </div>
                ))}
              </div>
            </Card>
          </ErrorBoundary>
        </div>
      </div>

      {/* Bottom Grid: Recent Appointments & System Audit Logs */}
      <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <ErrorBoundary level="widget" title="Recent Appointments">
          <Card
            title="Recent Appointments"
            headerAction={
              <Link to="/super-admin/appointments" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
                View All →
              </Link>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recentAppointments.map((apt) => (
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
                      {apt.doctorName} • {apt.departmentName}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <StatusBadge status={apt.status} />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {apt.slot}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </ErrorBoundary>

        {/* System Activity & Security Logs */}
        <ErrorBoundary level="widget" title="Audit Stream">
          <Card
            title="Live Security & Audit Stream"
            headerAction={
              <Link to="/super-admin/audit" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
                Full Audit Trail →
              </Link>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {recentLogs.map((log) => (
                <div
                  key={log._id}
                  style={{
                    padding: '0.65rem',
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.825rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                    <span style={{ color: 'var(--primary-700)' }}>{log.action}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {formatDateTime(log.createdAt)}
                    </span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                    By <strong>{log.actorId}</strong> ({log.actorRole}) • Module: {log.module}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
