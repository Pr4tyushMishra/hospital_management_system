import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Award, Users, Target, Activity } from 'lucide-react';
import SectionHeader from '../../components/shared/SectionHeader';
import Button from '../../components/ui/Button';

export const AboutPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '4rem' }}>
      {/* Banner */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--primary-600)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            About CarePulse Hospital
          </span>
          <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            Transforming Healthcare Through Innovation & Empathy
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Founded on the belief that state-of-the-art medical expertise and warm human connection must go hand in hand, CarePulse has been serving communities since 2005.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container">
        <div className="grid grid-cols-1 md-grid-cols-2 gap-8">
          <div className="card-elevated" style={{ padding: '2rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-50)',
                color: 'var(--primary-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <Target size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Our Clinical Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              To deliver exceptional, evidence-driven healthcare services with uncompromising safety, transparent clinical outcomes, and rapid accessibility for all patients regardless of background.
            </p>
          </div>

          <div className="card-elevated" style={{ padding: '2rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--success-50)',
                color: 'var(--success-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <Heart size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              To be the benchmark for tertiary hospital care, clinical research, and patient empowerment across the nation through robotic technologies and digital integration.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership & Values */}
      <section className="container">
        <SectionHeader
          badge="Core Values"
          title="The Principles That Guide Every Treatment"
          subtitle="Our staff of over 1,200 healthcare professionals operate by four central tenets."
        />

        <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-4 gap-6">
          <div className="card-elevated" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <ShieldCheck size={32} color="var(--primary-600)" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ marginBottom: '0.5rem' }}>Patient Safety First</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Rigorous infection control protocols and zero-tolerance medical safety benchmarks.
            </p>
          </div>

          <div className="card-elevated" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <Activity size={32} color="var(--primary-600)" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ marginBottom: '0.5rem' }}>Precision Diagnostics</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              High-resolution 3T MRI, 128-slice CT scans, and computerized lab automation.
            </p>
          </div>

          <div className="card-elevated" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <Users size={32} color="var(--primary-600)" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ marginBottom: '0.5rem' }}>Multidisciplinary Care</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Tumor boards and joint specialty consults for comprehensive treatment planning.
            </p>
          </div>

          <div className="card-elevated" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <Award size={32} color="var(--primary-600)" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ marginBottom: '0.5rem' }}>Global Accreditations</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Recognized by JCI, NABH, and CAP for clinical excellence and laboratory integrity.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-subtle)' }}>
          <h3>Need to speak with our clinical coordinator?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Our patient relations department is ready to guide you to the right department.
          </p>
          <Link to="/contact">
            <Button variant="primary">Contact Hospital Office</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
