import React from 'react';
import type { CapitalGains } from '../types';
import { formatINR } from '../utils/formatters';
import { netGain } from '../utils/gainCalculator';

interface GainsCardProps {
  title: string;
  gains: CapitalGains;
  variant: 'pre' | 'post';
}

const Row: React.FC<{ label: string; value: number; colored?: boolean; mono?: boolean }> = ({
  label, value, colored, mono
}) => {
  const color = colored
    ? value >= 0 ? '#34c759' : '#ff453a'
    : 'rgba(255,255,255,0.85)';

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)' }}>{label}</span>
      <span style={{
        fontSize: '13px',
        fontWeight: 600,
        color,
        fontFamily: mono ? "'Space Mono', monospace" : undefined,
      }}>
        {formatINR(value)}
      </span>
    </div>
  );
};

export const GainsCard: React.FC<GainsCardProps> = ({ title, gains, variant }) => {
  const { netST, netLT, realised } = netGain(gains);

  const cardStyle: React.CSSProperties =
    variant === 'pre'
      ? {
          background: '#111827',
          border: '1px solid rgba(255,255,255,0.07)',
        }
      : {
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
        };

  const dividerColor = variant === 'pre'
    ? 'rgba(255,255,255,0.06)'
    : 'rgba(255,255,255,0.12)';

  const labelStyle: React.CSSProperties = {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: variant === 'pre' ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.55)',
    marginBottom: '12px',
    marginTop: 0,
  };

  return (
    <div
      style={{
        flex: 1,
        borderRadius: '20px',
        padding: '24px',
        ...cardStyle,
      }}
    >
      <p style={{
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: variant === 'pre' ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.6)',
        marginTop: 0,
        marginBottom: '4px',
      }}>
        {variant === 'pre' ? 'Pre-Harvesting' : 'After-Harvesting'}
      </p>
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e8eaf0', marginTop: 0, marginBottom: '20px' }}>
        {title}
      </h3>

      {/* Short-Term */}
      <p style={labelStyle}>Short-Term Capital Gains</p>
      <Row label="Profits" value={gains.stcg.profits} mono />
      <Row label="Losses" value={gains.stcg.losses} mono />
      <Row label="Net STCG" value={netST} colored mono />

      <div style={{ height: '1px', background: dividerColor, margin: '14px 0' }} />

      {/* Long-Term */}
      <p style={labelStyle}>Long-Term Capital Gains</p>
      <Row label="Profits" value={gains.ltcg.profits} mono />
      <Row label="Losses" value={gains.ltcg.losses} mono />
      <Row label="Net LTCG" value={netLT} colored mono />

      <div style={{ height: '1px', background: dividerColor, margin: '14px 0' }} />

      {/* Realised */}
      <div style={{
        background: variant === 'pre' ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.1)',
        borderRadius: '12px',
        padding: '12px 14px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
          Realised Capital Gains
        </span>
        <span style={{
          fontSize: '15px',
          fontWeight: 700,
          color: realised >= 0 ? '#34c759' : '#ff453a',
          fontFamily: "'Space Mono', monospace",
        }}>
          {formatINR(realised)}
        </span>
      </div>
    </div>
  );
};
