import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

export const PublicFooter = () => {
  return (
    <footer
      style={{
        backgroundColor: '#0b132b',
        color: '#f8fafc',
        paddingTop: '4rem',
        paddingBottom: '2rem',
        marginTop: 'auto',
        borderTop: '1px solid #1e293b',
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-8" style={{ marginBottom: '3rem' }}>
          {/* Col 1: Brand & Mission */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                }}
              >
                <Activity size={20} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, color: '#ffffff' }}>
                CarePulse<span style={{ color: 'var(--primary-500)' }}>.</span>
              </span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Pioneering compassionate medical excellence, cutting-edge diagnostic technology, and personalized patient care 24/7/365.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontSize: '0.825rem' }}>
              <ShieldCheck size={16} /> JCI & NABH Nationally Accredited
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '1.25rem' }}>Hospital Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
              <li>
                <Link to="/departments" style={{ color: '#94a3b8' }}>Specialty Departments</Link>
              </li>
              <li>
                <Link to="/doctors" style={{ color: '#94a3b8' }}>Find a Physician</Link>
              </li>
              <li>
                <Link to="/services" style={{ color: '#94a3b8' }}>Diagnostic Imaging & Labs</Link>
              </li>
              <li>
                <Link to="/appointment" style={{ color: '#94a3b8' }}>Online Appointment Booking</Link>
              </li>
              <li>
                <Link to="/faq" style={{ color: '#94a3b8' }}>Insurance & Patient FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Portal Access & Legal */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '1.25rem' }}>Patient & Staff Access</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
              <li>
                <Link to="/login" style={{ color: '#94a3b8' }}>Patient Portal Sign In</Link>
              </li>
              <li>
                <Link to="/register" style={{ color: '#94a3b8' }}>Patient Account Registration</Link>
              </li>
              <li>
                <Link to="/login" style={{ color: '#94a3b8' }}>Staff & Doctor Login</Link>
              </li>
              <li>
                <Link to="/privacy" style={{ color: '#94a3b8' }}>Privacy Policy (HIPAA)</Link>
              </li>
              <li>
                <Link to="/terms" style={{ color: '#94a3b8' }}>Terms of Medical Service</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '1.25rem' }}>Emergency & Location</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.875rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={18} color="#38bdf8" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>100 Medical Center Way, Suite 500, Boston, MA 02115</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>+1 (555) 911-0000 (Emergency 24x7)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>care@carepulse.org</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Clock size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
                <span>Emergency: 24/7 | OPD: 8:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            borderTop: '1px solid #1e293b',
            paddingTop: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: '#64748b',
          }}
        >
          <div>
            © {new Date().getFullYear()} CarePulse Medical Health System. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Engineered for accessible healthcare.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
