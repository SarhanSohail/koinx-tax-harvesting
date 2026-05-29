import React from 'react';
import { formatINR } from '../utils/formatters';

interface SavingsBannerProps {
  savings: number;
  show: boolean;
}

export const SavingsBanner: React.FC<SavingsBannerProps> = ({ savings, show }) => {
  if (!show) return null;

  return (
    <div
      className="mb-6 animate-slideDown"
      style={{
        background: 'linear-gradient(135deg, rgba(52,199,89,0.12) 0%, rgba(52,199,89,0.06) 100%)',
        border: '1px solid rgba(52,199,89,0.25)',
        borderRadius: '14px',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}
    >
      <span style={{ fontSize: '20px', lineHeight: 1 }}>🎉</span>
      <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#34c759' }}>
        You're going to save{' '}
        <span style={{ fontFamily: "'Space Mono', monospace" }}>{formatINR(savings)}</span>{' '}
        in taxes!
      </p>
    </div>
  );
};
