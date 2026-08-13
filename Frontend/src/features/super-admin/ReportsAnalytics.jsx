import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, DollarSign } from 'lucide-react';
import { reportsService } from '../../api/reports.service';
import Card from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import SectionHeader from '../../components/shared/SectionHeader';
import { formatCurrency } from '../../utils/formatters';

export const ReportsAnalytics = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsService.getOverview().then((res) => {
      setReport(res.data);
      setLoading(false);
    });
  }, []);

  const kpis = report?.kpi || {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader
        badge="Business Intelligence"
        title="Hospital Reports & Operational Analytics"
        subtitle="Revenue trajectories, department occupancy metrics, and clinical efficiency reports."
      />

      <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-4 gap-6">
        <StatCard title="Gross YTD Revenue" value={formatCurrency(kpis.totalRevenue * 4.2)} color="success" icon={DollarSign} />
        <StatCard title="Total Consultations" value={kpis.totalAppointments * 4} color="primary" icon={Calendar} />
        <StatCard title="Patient Registry" value={kpis.totalPatients} color="info" icon={Users} />
        <StatCard title="Bed Occupancy" value={`${kpis.bedOccupancyRate}%`} color="warning" icon={TrendingUp} />
      </div>

      {/* Monthly Revenue Trends Bar Graph Simulation */}
      <Card title="Monthly Revenue Trajectory ($ USD)">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', height: '220px', padding: '1rem 0' }}>
          {report?.revenueTrends?.map((item) => {
            const maxVal = 160000;
            const heightPercent = (item.revenue / maxVal) * 100;
            return (
              <div key={item.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                  ${(item.revenue / 1000).toFixed(0)}k
                </div>
                <div
                  style={{
                    width: '100%',
                    maxWidth: '48px',
                    height: `${heightPercent}%`,
                    background: 'var(--primary-gradient)',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'height 0.5s ease',
                  }}
                />
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {item.month}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Clinical Department Breakdown */}
      <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
        <Card title="Patient Volume by Specialty">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {report?.departmentDistribution?.map((dept) => (
              <div key={dept.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px' }}>
                  <span>{dept.name}</span>
                  <span>{dept.patientCount} admissions ({dept.percentage}%)</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-full)' }}>
                  <div style={{ width: `${dept.percentage}%`, height: '100%', backgroundColor: 'var(--primary-600)', borderRadius: 'var(--radius-full)' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Appointment Completion Efficiency">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {report?.appointmentStatuses?.map((st) => (
              <div key={st.status} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: st.color }} />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{st.status}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1rem' }}>{st.count} Visits</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ReportsAnalytics;
