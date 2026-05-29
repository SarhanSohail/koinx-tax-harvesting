import React from 'react';
import { formatINR, formatSmall } from '../utils/formatters';

interface GainChipProps {
  value: number;
  label?: string;
}

export const GainChip: React.FC<GainChipProps> = ({ value, label }) => {
  const isPos = value >= 0;
  const abs = Math.abs(value);

  const display = abs >= 100
    ? formatINR(value)
    : (isPos ? '+' : '-') + '₹' + formatSmall(abs);

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '2px',
        padding: '2px 7px',
        borderRadius: '99px',
        fontSize: '11px',
        fontWeight: 600,
        fontFamily: "'Space Mono', monospace",
        letterSpacing: '0.01em',
        background: isPos ? 'rgba(52,199,89,0.12)' : 'rgba(255,69,58,0.12)',
        color: isPos ? '#34c759' : '#ff453a',
        border: `1px solid ${isPos ? 'rgba(52,199,89,0.2)' : 'rgba(255,69,58,0.2)'}`,
        whiteSpace: 'nowrap',
      }}
    >
      {isPos ? '▲' : '▼'} {label || display}
    </span>
  );
};
