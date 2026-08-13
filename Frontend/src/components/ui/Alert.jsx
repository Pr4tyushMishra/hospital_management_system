import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export const Alert = ({
  type = 'info', // info | success | warning | danger
  title = null,
  children,
  onClose = null,
  className = '',
}) => {
  const styles = {
    info: { bg: 'var(--info-50)', border: 'var(--info-100)', color: 'var(--info-700)', icon: Info },
    success: { bg: 'var(--success-50)', border: 'var(--success-100)', color: 'var(--success-700)', icon: CheckCircle },
    warning: { bg: 'var(--warning-50)', border: 'var(--warning-100)', color: 'var(--warning-700)', icon: AlertTriangle },
    danger: { bg: 'var(--danger-50)', border: 'var(--danger-100)', color: 'var(--danger-700)', icon: AlertCircle },
  };

  const current = styles[type] || styles.info;
  const IconComponent = current.icon;

  return (
    <div
      style={{
        backgroundColor: current.bg,
        border: `1px solid ${current.border}`,
        borderRadius: 'var(--radius-md)',
        padding: '0.875rem 1.25rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        color: current.color,
      }}
      className={className}
      role="alert"
    >
      <div style={{ flexShrink: 0, marginTop: '2px' }}>
        <IconComponent size={18} />
      </div>
      <div style={{ flex: 1, fontSize: '0.875rem' }}>
        {title && <div style={{ fontWeight: 600, marginBottom: '2px' }}>{title}</div>}
        <div style={{ color: 'var(--text-secondary)' }}>{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'inherit',
            padding: '2px',
          }}
          aria-label="Dismiss alert"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;
