import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Shield,
  Building2,
  Stethoscope,
  Activity,
  Calendar,
  CreditCard,
  FileText,
  BarChart3,
  ScrollText,
  Settings,
  User,
  MessageSquare,
  Bell,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Badge from '../ui/Badge';

export const DashboardSidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    // Use replace:true so the protected dashboard is removed from the
    // browser history stack — back/forward cannot restore the session.
    navigate('/login', { replace: true });
  };

  if (!user) return null;

  const role = user.role;

  // Super Admin Navigation Menu
  const superAdminNav = [
    { label: 'Overview', path: '/super-admin', icon: LayoutDashboard, end: true },
    { label: 'Admin & Staff', path: '/super-admin/admins', icon: Shield },
    { label: 'User Directory', path: '/super-admin/users', icon: Users },
    { label: 'Permission Matrix', path: '/super-admin/permissions', icon: Settings },
    { label: 'Departments', path: '/super-admin/departments', icon: Building2 },
    { label: 'Doctors', path: '/super-admin/doctors', icon: Stethoscope },
    { label: 'Services & Pricing', path: '/super-admin/services', icon: Activity },
    { label: 'Appointments', path: '/super-admin/appointments', icon: Calendar },
    { label: 'Billing & Invoices', path: '/super-admin/invoices', icon: CreditCard },
    { label: 'Content Manager', path: '/super-admin/content', icon: FileText },
    { label: 'Reports & Analytics', path: '/super-admin/reports', icon: BarChart3 },
    { label: 'Audit & System Logs', path: '/super-admin/audit', icon: ScrollText },
    { label: 'System Settings', path: '/super-admin/settings', icon: Settings },
  ];

  // Admin / Staff Navigation Menu
  const adminNav = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Patient Registry', path: '/admin/patients', icon: Users },
    { label: 'Doctor Schedules', path: '/admin/doctors', icon: Stethoscope },
    { label: 'Appointment Desk', path: '/admin/appointments', icon: Calendar },
    { label: 'Billing & Invoicing', path: '/admin/billing', icon: CreditCard },
    { label: 'Patient Enquiries', path: '/admin/enquiries', icon: MessageSquare },
    { label: 'Operational Reports', path: '/admin/reports', icon: BarChart3 },
    { label: 'My Profile', path: '/admin/profile', icon: User },
  ];

  // Patient Navigation Menu
  const patientNav = [
    { label: 'My Health Portal', path: '/patient', icon: LayoutDashboard, end: true },
    { label: 'Book Appointment', path: '/patient/book', icon: Calendar },
    { label: 'Find Doctors', path: '/patient/doctors', icon: Stethoscope },
    { label: 'My Appointments', path: '/patient/appointments', icon: Activity },
    { label: 'Billing & Invoices', path: '/patient/billing', icon: CreditCard },
    { label: 'Notifications', path: '/patient/notifications', icon: Bell },
    { label: 'My Profile', path: '/patient/profile', icon: User },
    { label: 'Security & Settings', path: '/patient/settings', icon: Settings },
  ];

  const currentNav =
    role === 'super_admin' ? superAdminNav : role === 'admin' ? adminNav : patientNav;

  return (
    <aside
      style={{
        width: '260px',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        borderRight: '1px solid #1e293b',
        flexShrink: 0,
      }}
      className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}
    >
      {/* Brand Header */}
      <div
        style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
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
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
            CarePulse<span style={{ color: 'var(--primary-500)' }}>.</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.05em' }}>
            {user.getFormattedRole().toUpperCase()}
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.75rem' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.5rem 0.75rem' }}>
          Navigation
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {currentNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#ffffff' : '#94a3b8',
                  backgroundColor: isActive ? 'rgba(2, 132, 199, 0.25)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--primary-500)' : '3px solid transparent',
                  textDecoration: 'none',
                  transition: 'all var(--transition-fast)',
                })}
              >
                <Icon size={18} />
                <span style={{ flex: 1 }}>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User Footer Profile & Fast Signout */}
      <div
        style={{
          padding: '1rem',
          borderTop: '1px solid #1e293b',
          backgroundColor: '#090d16',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', overflow: 'hidden' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-600)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {user.getInitials()}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#ffffff', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              {user.name}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              {user.email}
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ef4444',
            cursor: 'pointer',
            padding: '0.4rem',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          title="Sign Out"
          aria-label="Sign Out"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
