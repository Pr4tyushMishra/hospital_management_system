import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend = null, // { value: '+12.5%', isPositive: true, text: 'vs last month' }
  color = 'primary', // primary | success | warning | danger | info
  subtitle = null,
  onClick = null,
}) => {
  const colorStyles = {
    primary: { bg: 'var(--primary-50)', color: 'var(--primary-600)', border: 'var(--primary-200)' },
    success: { bg: 'var(--success-50)', color: 'var(--success-600)', border: 'var(--success-100)' },
    warning: { bg: 'var(--warning-50)', color: 'var(--warning-600)', border: 'var(--warning-100)' },
    danger: { bg: 'var(--danger-50)', color: 'var(--danger-600)', border: 'var(--danger-100)' },
    info: { bg: 'var(--info-50)', color: 'var(--info-600)', border: 'var(--info-100)' },
  };

  const scheme = colorStyles[color] || colorStyles.primary;

  return (
    <div
      className="card-elevated"
      onClick={onClick}
      style={{
        padding: '1.25rem',
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.75rem',
        minWidth: 0,
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span
          style={{
            fontSize: '0.825rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            lineHeight: 1.3,
            flex: 1,
            wordBreak: 'break-word',
          }}
        >
          {title}
        </span>
        {Icon && (
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: scheme.bg,
              color: scheme.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>

      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 'clamp(1.25rem, 1.6vw, 1.6rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={typeof value === 'string' || typeof value === 'number' ? String(value) : ''}
        >
          {value}
        </div>
        {subtitle && (
          <p
            style={{
              fontSize: '0.775rem',
              color: 'var(--text-muted)',
              marginTop: '4px',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {trend && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.35rem',
            fontSize: '0.775rem',
            marginTop: '0.2rem',
            lineHeight: 1.3,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontWeight: 700,
              color: trend.isPositive ? 'var(--success-600)' : 'var(--danger-600)',
              whiteSpace: 'nowrap',
            }}
          >
            {trend.isPositive ? (
              <TrendingUp size={13} style={{ marginRight: '2px' }} />
            ) : (
              <TrendingDown size={13} style={{ marginRight: '2px' }} />
            )}
            {trend.value}
          </span>
          <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {trend.text || 'vs last month'}
          </span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
