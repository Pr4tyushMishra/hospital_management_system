import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';

export const ErrorState = ({
  title = 'Failed to load data',
  message = 'An error occurred while communicating with the hospital servers.',
  onRetry = null,
  className = '',
}) => {
  return (
    <div
      style={{
        padding: '3rem 1.5rem',
        textAlign: 'center',
        backgroundColor: 'var(--danger-50)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--danger-100)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
      }}
      className={className}
    >
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          backgroundColor: 'var(--danger-100)',
          color: 'var(--danger-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <AlertCircle size={26} />
      </div>
      <h4 style={{ margin: 0, color: 'var(--danger-700)', fontSize: '1.1rem' }}>{title}</h4>
      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '420px' }}>
        {message}
      </p>
      {onRetry && (
        <div style={{ marginTop: '0.5rem' }}>
          <Button onClick={onRetry} variant="secondary" size="sm" icon={RefreshCw}>
            Retry Request
          </Button>
        </div>
      )}
    </div>
  );
};

export default ErrorState;
