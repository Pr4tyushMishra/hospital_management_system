import React from 'react';

export const Card = ({
  title,
  subtitle,
  headerAction,
  children,
  footer,
  variant = 'elevated', // elevated | glass | subtle
  className = '',
  style = {},
}) => {
  const variantClass =
    variant === 'glass'
      ? 'card-glass'
      : variant === 'subtle'
      ? 'bg-subtle'
      : 'card-elevated';

  return (
    <div className={`${variantClass} ${className}`} style={{ ...style, overflow: 'hidden' }}>
      {(title || headerAction) && (
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            {title && <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{title}</h3>}
            {subtitle && (
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {subtitle}
              </p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div style={{ padding: '1.5rem' }}>{children}</div>
      {footer && (
        <div
          style={{
            padding: '1rem 1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
