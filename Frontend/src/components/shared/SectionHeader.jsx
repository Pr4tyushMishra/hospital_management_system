import React from 'react';

export const SectionHeader = ({
  title,
  subtitle = null,
  action = null,
  centered = false,
  badge = null,
  className = '',
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: centered ? 'column' : 'row',
        alignItems: centered ? 'center' : 'flex-start',
        justifyContent: centered ? 'center' : 'space-between',
        textAlign: centered ? 'center' : 'left',
        gap: '1rem',
        marginBottom: '2rem',
      }}
      className={className}
    >
      <div style={{ maxWidth: centered ? '680px' : 'none' }}>
        {badge && (
          <div style={{ marginBottom: '0.5rem' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                fontWeight: 600,
                backgroundColor: 'var(--primary-50)',
                color: 'var(--primary-600)',
                border: '1px solid var(--primary-100)',
              }}
            >
              {badge}
            </span>
          </div>
        )}
        <h2 style={{ fontSize: '1.75rem', margin: 0, letterSpacing: '-0.02em' }}>{title}</h2>
        {subtitle && (
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '0.5rem', margin: 0 }}>
            {subtitle}
          </p>
        )}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
};

export default SectionHeader;
