import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, User, Check, ExternalLink } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { mockNotifications } from '../../api/mockData';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export const DashboardTopbar = ({ onToggleSidebar }) => {
  const { user, switchRoleDemo } = useAuth();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.readAt).length;

  const handleRoleChange = (role) => {
    const newUser = switchRoleDemo(role);
    if (newUser.role === 'super_admin') navigate('/super-admin');
    else if (newUser.role === 'admin') navigate('/admin');
    else navigate('/patient');
  };

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, readAt: new Date().toISOString() }))
    );
  };

  return (
    <header
      style={{
        height: '68px',
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      {/* Left: Mobile Toggle & Welcome Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleSidebar}
          className="btn btn-ghost btn-sm"
          style={{ padding: '0.4rem', display: 'flex', alignItems: 'center' }}
          aria-label="Toggle Sidebar Menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Welcome back, {user?.name || 'User'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Hospital Portal • {user?.getFormattedRole()}
          </div>
        </div>
      </div>

      {/* Right: Role Switcher Demo Helper + Notification Bell + Public Site Link */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Role Quick-Switch Dropdown for Evaluation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: 'var(--bg-subtle)',
            padding: '0.25rem 0.5rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.75rem',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Demo Role:</span>
          <select
            value={user?.role || 'patient'}
            onChange={(e) => handleRoleChange(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              fontWeight: 700,
              color: 'var(--primary-600)',
              cursor: 'pointer',
              outline: 'none',
              fontSize: '0.75rem',
            }}
          >
            <option value="super_admin">Super Admin</option>
            <option value="admin">Admin / Staff</option>
            <option value="patient">User / Patient</option>
          </select>
        </div>

        {/* Public Portal Link */}
        <Link to="/" target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="sm" icon={ExternalLink}>
            Public Site
          </Button>
        </Link>

        {/* Notifications Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="btn btn-ghost btn-sm"
            style={{
              position: 'relative',
              padding: '0.45rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="View notifications"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--danger-500)',
                  color: '#ffffff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {notifOpen && (
            <div
              className="card-elevated"
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '0.5rem',
                width: '320px',
                zIndex: 60,
                padding: '0.75rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                  paddingBottom: '0.5rem',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>Notifications</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--primary-600)',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }}
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '260px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                    No new notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n._id}
                      style={{
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: n.readAt ? 'transparent' : 'var(--primary-50)',
                        fontSize: '0.8rem',
                      }}
                    >
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{n.title}</div>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{n.message}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardTopbar;
