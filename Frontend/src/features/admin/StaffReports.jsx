import React, { useState, useEffect } from 'react';
import { BarChart3, Users, Calendar, CheckCircle2 } from 'lucide-react';
import { reportsService } from '../../api/reports.service';
import Card from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import SectionHeader from '../../components/shared/SectionHeader';

export const StaffReports = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    reportsService.getOverview().then((res) => setReport(res.data));
  }, []);

  const kpis = report?.kpi || {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SectionHeader
        badge="Operations Intelligence"
        title="Operational Summaries & Daily Census"
        subtitle="Departmental consultation volumes, patient turnaround metrics, and triage efficiency."
      />

      <div className="grid grid-cols-1 sm-grid-cols-3 gap-6">
        <StatCard title="Daily Patient Check-Ins" value="42" color="primary" icon={Users} />
        <StatCard title="Scheduled Consultations" value={kpis.totalAppointments || 326} color="info" icon={Calendar} />
        <StatCard title="Completed Consultations" value="284" color="success" icon={CheckCircle2} />
      </div>

      <Card title="Departmental OPD Volume">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {report?.departmentDistribution?.map((dept) => (
            <div key={dept.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px' }}>
                <span>{dept.name}</span>
                <span>{dept.patientCount} patients ({dept.percentage}%)</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-full)' }}>
                <div style={{ width: `${dept.percentage}%`, height: '100%', backgroundColor: 'var(--primary-600)', borderRadius: 'var(--radius-full)' }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default StaffReports;
