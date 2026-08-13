import React from 'react';
import { CheckCircle2, Clock, Check, XCircle } from 'lucide-react';

export const Timeline = ({ status = 'pending', steps = null }) => {
  const defaultSteps = [
    { key: 'pending', label: 'Requested / Pending', desc: 'Appointment submitted for clinical scheduling' },
    { key: 'confirmed', label: 'Confirmed & Scheduled', desc: 'Doctor allocated, slot confirmed' },
    { key: 'completed', label: 'Completed / Consulted', desc: 'Consultation completed, records filed' },
  ];

  const currentSteps = steps || defaultSteps;
  const isCancelled = status === 'cancelled';

  const getStepIndex = (st) => {
    if (st === 'pending') return 0;
    if (st === 'confirmed') return 1;
    if (st === 'completed') return 2;
    return -1;
  };

  const activeIdx = getStepIndex(status);

  if (isCancelled) {
    return (
      <div
        style={{
          padding: '1.25rem',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--danger-50)',
          border: '1px solid var(--danger-100)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <XCircle size={28} color="var(--danger-600)" />
        <div>
          <div style={{ fontWeight: 600, color: 'var(--danger-700)', fontSize: '0.95rem' }}>
            Appointment Cancelled
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            This appointment was cancelled. You may schedule a new booking at any time.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '0.5rem 0' }}>
      {currentSteps.map((step, idx) => {
        const isDone = idx < activeIdx;
        const isCurrent = idx === activeIdx;

        return (
          <div key={step.key} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
            {/* Timeline line */}
            {idx < currentSteps.length - 1 && (
              <div
                style={{
                  position: 'absolute',
                  left: '15px',
                  top: '32px',
                  bottom: '-16px',
                  width: '2px',
                  backgroundColor: idx < activeIdx ? 'var(--primary-500)' : 'var(--border-subtle)',
                  zIndex: 1,
                }}
              />
            )}

            {/* Step Icon */}
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: isDone
                  ? 'var(--success-500)'
                  : isCurrent
                  ? 'var(--primary-600)'
                  : 'var(--bg-subtle)',
                color: isDone || isCurrent ? '#ffffff' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                zIndex: 2,
                boxShadow: isCurrent ? '0 0 0 4px var(--primary-100)' : 'none',
              }}
            >
              {isDone ? <Check size={16} /> : isCurrent ? <Clock size={16} /> : <span>{idx + 1}</span>}
            </div>

            {/* Step Content */}
            <div>
              <div
                style={{
                  fontSize: '0.95rem',
                  fontWeight: isCurrent ? 700 : 600,
                  color: isCurrent ? 'var(--primary-700)' : isDone ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {step.label}
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {step.desc}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
