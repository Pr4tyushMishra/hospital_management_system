import React from 'react';

export const Skeleton = ({
  type = 'line', // line | card | table | circle
  rows = 3,
  columns = 4,
  height = '20px',
  width = '100%',
  className = '',
}) => {
  if (type === 'circle') {
    return (
      <div
        className={`skeleton ${className}`}
        style={{
          width: width || '44px',
          height: width || '44px',
          borderRadius: '50%',
        }}
      />
    );
  }

  if (type === 'card') {
    return (
      <div
        style={{
          padding: '1.5rem',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
        className={className}
      >
        <div className="skeleton" style={{ height: '24px', width: '60%' }} />
        <div className="skeleton" style={{ height: '16px', width: '100%' }} />
        <div className="skeleton" style={{ height: '16px', width: '80%' }} />
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div
        style={{
          width: '100%',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-subtle)',
          overflow: 'hidden',
          padding: '1rem',
        }}
        className={className}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: '1rem',
            marginBottom: '1rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {Array.from({ length: columns }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '20px', width: '70%' }} />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gap: '1rem',
              padding: '0.75rem 0',
              borderBottom: r === rows - 1 ? 'none' : '1px solid var(--border-subtle)',
            }}
          >
            {Array.from({ length: columns }).map((_, c) => (
              <div key={c} className="skeleton" style={{ height: '16px', width: '85%' }} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width }} className={className}>
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="skeleton"
          style={{
            height,
            width: idx === rows - 1 && rows > 1 ? '70%' : '100%',
          }}
        />
      ))}
    </div>
  );
};

export default Skeleton;
