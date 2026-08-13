import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ShieldCheck,
  Award,
  Users,
  Clock,
  ArrowRight,
  Heart,
  Activity,
  CheckCircle,
  PhoneCall,
  Stethoscope,
  Building2,
  Star,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/shared/SectionHeader';
import { departmentsService } from '../../api/departments.service';
import { doctorsService } from '../../api/doctors.service';
import { servicesService } from '../../api/services.service';
import { contentService } from '../../api/content.service';
import ErrorBoundary from '../../core/ErrorBoundary';

export const HomePage = () => {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    departmentsService.list({ limit: 4 }).then((res) => setDepartments(res?.data || []));
    doctorsService.list({ limit: 3 }).then((res) => setDoctors(res?.data || []));
    servicesService.list({ limit: 4 }).then((res) => setServices(res?.data || []));
    contentService.getNotices({ limit: 2 }).then((res) => setNotices(res?.data || []));
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem', paddingBottom: '4rem' }}>
      {/* 1. Hero Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 50%, #eff6ff 100%)',
          padding: '4.5rem 0 5rem',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md-grid-cols-2 gap-8 items-center">
            {/* Hero Left Content */}
            <div style={{ maxWidth: '580px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: '1px solid var(--primary-200)',
                  color: 'var(--primary-700)',
                  fontSize: '0.825rem',
                  fontWeight: 700,
                  marginBottom: '1.25rem',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <ShieldCheck size={16} color="var(--primary-600)" />
                NABH & JCI Accredited Tertiary Care Hospital
              </div>

              <h1
                style={{
                  fontSize: '3rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#0f172a',
                  lineHeight: 1.15,
                  marginBottom: '1.25rem',
                }}
              >
                Advanced Healthcare,{' '}
                <span
                  style={{
                    background: 'var(--primary-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Compassionate Care.
                </span>
              </h1>

              <p
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '2rem',
                }}
              >
                CarePulse combines world-class medical specialists, state-of-the-art diagnostic technology, and real-time digital health management to serve you and your family.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/appointment">
                  <Button variant="primary" size="lg" icon={Calendar}>
                    Book an Appointment
                  </Button>
                </Link>
                <Link to="/doctors">
                  <Button variant="secondary" size="lg" icon={Stethoscope}>
                    Find Specialists
                  </Button>
                </Link>
              </div>

              {/* Quick Feature Bullets */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  marginTop: '2.5rem',
                  paddingTop: '1.75rem',
                  borderTop: '1px solid rgba(203, 213, 225, 0.6)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  <CheckCircle size={18} color="var(--success-600)" /> 24/7 Emergency & Trauma
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  <CheckCircle size={18} color="var(--success-600)" /> Digital Patient Portal
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  <CheckCircle size={18} color="var(--success-600)" /> 40+ Super-Specialties
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div style={{ position: 'relative' }}>
              <div
                className="card-elevated"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-xl)',
                  background: '#ffffff',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--primary-gradient)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                    }}
                  >
                    <Activity size={26} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Immediate Care & Triage</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Available 24 Hours • Rapid Response Team
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--primary-50)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--primary-200)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-700)' }}>
                      EMERGENCY HELPLINE
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--danger-600)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--danger-500)', display: 'inline-block' }} /> Live 24/7
                    </span>
                  </div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    +1 (555) 911-0000
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', margin: 0 }}>
                    Direct dispatch to ambulance, cardiac ICU, and trauma triage teams.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-600)' }}>48+</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Senior Specialists</div>
                  </div>
                  <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success-600)' }}>99.2%</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Patient Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics Bar */}
      <section className="container">
        <div
          className="grid grid-cols-2 md-grid-cols-4 gap-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-600)', fontFamily: 'var(--font-heading)' }}>25,000+</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Patients Treated Annually</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-600)', fontFamily: 'var(--font-heading)' }}>98.8%</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Clinical Accuracy</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-600)', fontFamily: 'var(--font-heading)' }}>15 Min</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Average OPD Wait Time</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-600)', fontFamily: 'var(--font-heading)' }}>24 / 7</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Trauma & Emergency Care</div>
          </div>
        </div>
      </section>

      {/* 3. Clinical Departments Showcase */}
      <section className="container">
        <SectionHeader
          badge="Centres of Excellence"
          title="Specialized Clinical Departments"
          subtitle="From preventative cardiology to advanced neurosurgery, our specialized departments provide full-spectrum medical excellence."
          action={
            <Link to="/departments">
              <Button variant="secondary" icon={ArrowRight} iconPosition="right">
                View All Departments
              </Button>
            </Link>
          }
        />

        <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-4 gap-6">
          {departments.map((dept) => (
            <ErrorBoundary key={dept._id} level="widget" title={dept.name}>
              <Link to={`/departments/${dept._id}`} style={{ textDecoration: 'none' }}>
                <Card className="card-elevated" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      height: '140px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      marginBottom: '1rem',
                    }}
                  >
                    <img
                      src={dept.image}
                      alt={dept.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {dept.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: '1rem' }}>
                    {dept.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '0.75rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--primary-600)',
                    }}
                  >
                    <span>{dept.doctorsCount} Specialists</span>
                    <ArrowRight size={14} />
                  </div>
                </Card>
              </Link>
            </ErrorBoundary>
          ))}
        </div>
      </section>

      {/* 4. Featured Specialists */}
      <section className="container">
        <SectionHeader
          badge="Medical Faculty"
          title="Meet Our Leading Doctors"
          subtitle="Experienced board-certified physicians, surgeons, and specialists committed to evidence-based healthcare."
          action={
            <Link to="/doctors">
              <Button variant="secondary" icon={ArrowRight} iconPosition="right">
                Explore All Doctors
              </Button>
            </Link>
          }
        />

        <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <ErrorBoundary key={doc._id} level="widget" title={doc.name}>
              <Card className="card-elevated">
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      border: '2px solid var(--primary-100)',
                    }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{doc.name}</h3>
                    <div style={{ fontSize: '0.825rem', color: 'var(--primary-600)', fontWeight: 600 }}>
                      {doc.departmentName}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.775rem', color: 'var(--warning-600)', marginTop: '2px' }}>
                      <Star size={13} fill="currentColor" /> {doc.rating || 4.9} (120+ reviews)
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {doc.specialization} • {doc.qualification}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Consultation Fee</span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ${doc.consultationFee}
                    </div>
                  </div>
                  <Link to={`/appointment?doctor=${doc._id}`}>
                    <Button variant="primary" size="sm" icon={Calendar}>
                      Book Visit
                    </Button>
                  </Link>
                </div>
              </Card>
            </ErrorBoundary>
          ))}
        </div>
      </section>

      {/* 5. Hospital Notices & Announcements */}
      {notices.length > 0 && (
        <section className="container">
          <div
            style={{
              backgroundColor: 'var(--primary-50)',
              border: '1px solid var(--primary-200)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
            }}
          >
            <SectionHeader
              badge="Latest Announcements"
              title="Hospital Notices & Updates"
              action={
                <Link to="/notices">
                  <Button variant="secondary" size="sm">
                    View All Notices
                  </Button>
                </Link>
              }
            />
            <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
              {notices.map((n) => (
                <div
                  key={n._id}
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-600)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    {n.category}
                  </div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{n.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                    {n.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Call To Action Footer Banner */}
      <section className="container">
        <div
          style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #0f172a 100%)',
            color: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: '3.5rem 2rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <h2 style={{ color: '#ffffff', fontSize: '2.25rem', marginBottom: '1rem' }}>
            Ready to experience world-class clinical care?
          </h2>
          <p style={{ color: '#e2e8f0', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Schedule your appointment online in under 2 minutes, manage health records, and connect with top physicians.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/appointment">
              <Button variant="secondary" size="lg" icon={Calendar}>
                Book Consultation Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" size="lg" style={{ color: '#ffffff', border: '1px solid rgba(255,255,255,0.4)' }}>
                Contact Support Desk
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
