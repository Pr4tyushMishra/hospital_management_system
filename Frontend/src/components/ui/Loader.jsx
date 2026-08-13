import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ size = 'md', message = 'Loading...', fullPage = false }) => {
  const pixelSize = size === 'sm' ? 20 : size === 'lg' ? 44 : 32;

  const content = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        padding: '2rem',
      }}
    >
      <Loader2
        size={pixelSize}
        color="var(--primary-600)"
        className="animate-spin"
      />
      {message && (
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {message}
        </span>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;
