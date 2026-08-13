import React from 'react';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/shared/SectionHeader';

export const PrivacyPage = () => {
  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem 5rem', maxWidth: '840px' }}>
      <SectionHeader
        badge="HIPAA & Patient Rights"
        title="Privacy Policy & Health Information Protection"
        subtitle="Last revised: February 2025"
      />
      <Card className="card-elevated" style={{ lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>1. Confidentiality of Health Records</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          CarePulse Hospital adheres to strict Health Insurance Portability and Accountability Act (HIPAA) compliance protocols. Your Electronic Health Records (EHR), lab results, and diagnostic scans are strictly confidential and encrypted at rest and in transit.
        </p>

        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>2. Data Collection & Access</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          We collect personal identification, demographic info, and insurance identifiers exclusively to deliver clinical treatment, process claims, and maintain continuity of care across attending physicians.
        </p>

        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>3. Patient Rights</h3>
        <p style={{ margin: 0 }}>
          Patients retain full rights to request copies of their medical charts, amend personal records, and revoke disclosure authorizations at any time via the Patient Portal.
        </p>
      </Card>
    </div>
  );
};

export const TermsPage = () => {
  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem 5rem', maxWidth: '840px' }}>
      <SectionHeader
        badge="Clinical Guidelines"
        title="Terms of Medical Service & Outpatient Care"
        subtitle="Last revised: February 2025"
      />
      <Card className="card-elevated" style={{ lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>1. Medical Advice Disclaimer</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          Information published on our public website is intended for educational purposes only and does not constitute formal medical diagnosis. In case of acute medical emergencies, immediately dial 911 or visit our 24/7 Trauma Pavilion.
        </p>

        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>2. Appointment Cancellations & Rescheduling</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          Outpatient consultations may be rescheduled or cancelled through the Patient Portal up to 4 hours before the scheduled time slot without penalty.
        </p>

        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>3. Invoicing & Insurance Settlement</h3>
        <p style={{ margin: 0 }}>
          Patients are responsible for deductibles and co-pays not covered by their primary insurance policy upon discharge or conclusion of outpatient services.
        </p>
      </Card>
    </div>
  );
};
