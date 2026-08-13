import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, PhoneCall, Calendar, Menu, X, User, LogIn, LayoutDashboard } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Button from '../ui/Button';
import Drawer from '../ui/Drawer';

export const PublicHeader = () => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Departments', path: '/departments' },
    { label: 'Doctors', path: '/doctors' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Notices', path: '/notices' },
  ];

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'super_admin') return '/super-admin';
    if (user.role === 'admin') return '/admin';
    return '/patient';
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'var(--bg-surface)' }}>
      {/* Top Emergency & Info Bar */}
      <div
        style={{
          backgroundColor: 'var(--primary-700)',
          color: '#ffffff',
          padding: '0.4rem 0',
          fontSize: '0.8rem',
          fontWeight: 500,
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <PhoneCall size={14} /> 24/7 Emergency: <strong>+1 (555) 911-0000</strong>
            </span>
            <span style={{ display: 'none', md: 'inline' }}>
              General Line: +1 (555) 100-CARE
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Accredited Tertiary Hospital & Research Facility</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-xs)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '70px',
          }}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--primary-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 2px 6px rgba(2, 132, 199, 0.3)',
              }}
            >
              <Activity size={24} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  lineHeight: 1.1,
                }}
              >
                CarePulse<span style={{ color: 'var(--primary-600)' }}>.</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.04em' }}>
                HOSPITAL SYSTEM
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--primary-600)' : 'var(--text-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)',
                    padding: '0.35rem 0',
                    borderBottom: isActive ? '2px solid var(--primary-600)' : '2px solid transparent',
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/appointment">
              <Button variant="primary" size="sm" icon={Calendar}>
                Book Appointment
              </Button>
            </Link>

            {isAuthenticated ? (
              <Link to={getDashboardPath()}>
                <Button variant="secondary" size="sm" icon={LayoutDashboard}>
                  Dashboard
                </Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="sm" icon={LogIn}>
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="btn btn-ghost btn-sm mobile-menu-btn"
              style={{ padding: '0.4rem', marginLeft: '0.25rem' }}
              aria-label="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Navigation Menu"
        position="right"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: location.pathname === link.path ? 'var(--primary-600)' : 'var(--text-primary)',
                backgroundColor: location.pathname === link.path ? 'var(--primary-50)' : 'transparent',
                fontWeight: location.pathname === link.path ? 700 : 500,
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '1rem', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Link to="/appointment" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" style={{ width: '100%' }} icon={Calendar}>
                Book Appointment
              </Button>
            </Link>
            {isAuthenticated ? (
              <Link to={getDashboardPath()} onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" style={{ width: '100%' }} icon={LayoutDashboard}>
                  Access Dashboard ({user?.getFormattedRole()})
                </Button>
              </Link>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" style={{ width: '100%' }} icon={LogIn}>
                  Sign In to Portal
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Drawer>
    </header>
  );
};

export default PublicHeader;
