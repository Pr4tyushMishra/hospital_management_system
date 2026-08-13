import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Home, LayoutDashboard } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Button from '../../components/ui/Button';

export const UnauthorizedPage = ({ requiredRoles = [], userRole = '' }) => {
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'super_admin') return '/super-admin';
    if (user.role === 'admin') return '/admin';
    return '/patient';
  };

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          maxWidth: '520px',
          width: '100%',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--danger-50)',
            color: 'var(--danger-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <ShieldAlert size={36} />
        </div>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>403 — Access Restricted</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          You do not have the required security credentials to view this medical administrative area.
        </p>

        {user && (
          <div
            style={{
              padding: '0.75rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-subtle)',
              fontSize: '0.825rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.75rem',
            }}
          >
            Your Active Role: <strong style={{ color: 'var(--text-primary)' }}>{user.getFormattedRole()}</strong>
            {requiredRoles.length > 0 && (
              <div>Required Roles: <strong>{requiredRoles.join(', ')}</strong></div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to={getDashboardPath()}>
            <Button variant="primary" icon={LayoutDashboard}>
              Return to My Dashboard
            </Button>
          </Link>
          <Link to="/">
            <Button variant="secondary" icon={Home}>
              Public Portal
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
