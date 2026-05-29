import React, { useState, useRef, useEffect } from 'react';
import type { Holding } from '../types';
import { useHarvest } from '../context/HarvestContext';
import { holdingKey } from '../utils/gainCalculator';
import { formatSmall, formatHolding } from '../utils/formatters';
import { GainChip } from './GainChip';

const DEFAULT_ROWS = 8;

function CoinLogo({ src, coin }: { src: string; coin: string }) {
  const [broken, setBroken] = useState(false);
  const initials = coin.replace(/^\$/, '').slice(0, 2).toUpperCase();

  // Deterministic color from coin name
  const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4'];
  const colorIdx = coin.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % colors.length;
  const bg = colors[colorIdx];

  if (broken) {
    return (
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '10px', fontWeight: 700, color: '#fff',
        flexShrink: 0,
      }}>
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={coin}
      width={28}
      height={28}
      style={{ borderRadius: '50%', flexShrink: 0, objectFit: 'cover' }}
      onError={() => setBroken(true)}
    />
  );
}

function IndeterminateCheckbox({
  checked, indeterminate, onChange
}: {
  checked: boolean;
  indeterminate: boolean;
  onChange: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      onClick={(e) => e.stopPropagation()}
    />
  );
}


export const HoldingsTable: React.FC = () => {
  const { state, dispatch } = useHarvest();
  const { holdings, selectedKeys } = state;
  const [showAll, setShowAll] = useState(false);

  const visibleHoldings = showAll ? holdings : holdings.slice(0, DEFAULT_ROWS);

  const allSelected = holdings.length > 0 && selectedKeys.size === holdings.length;
  const someSelected = selectedKeys.size > 0 && selectedKeys.size < holdings.length;

  const handleHeaderCheckbox = () => {
    if (allSelected) dispatch({ type: 'DESELECT_ALL' });
    else dispatch({ type: 'SELECT_ALL' });
  };

  const thStyle: React.CSSProperties = {
    padding: '10px 12px',
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.35)',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    background: 'rgba(255,255,255,0.03)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  };

  return (
    <div
      style={{
        background: '#12141f',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '20px',
        overflow: 'hidden',
      }}
    >
      {/* Table header text */}
      <div style={{ padding: '20px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#e8eaf0' }}>
            Holdings
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            Select assets to include in tax-loss harvesting
          </p>
        </div>
        {selectedKeys.size > 0 && (
          <div style={{
            fontSize: '12px',
            color: '#3b82f6',
            fontWeight: 600,
            background: 'rgba(59,130,246,0.08)',
            padding: '4px 12px',
            borderRadius: '99px',
            border: '1px solid rgba(59,130,246,0.15)',
          }}>
            {selectedKeys.size} selected
          </div>
        )}
      </div>

      {/* Scrollable table wrapper */}
      <div style={{ overflowX: 'auto', marginTop: '16px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '720px' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 44, padding: '10px 8px 10px 20px' }}>
                <IndeterminateCheckbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={handleHeaderCheckbox}
                />
              </th>
              <th style={{ ...thStyle, minWidth: 160 }}>Asset</th>
              <th style={{ ...thStyle, minWidth: 130 }}>Holdings / Avg Buy</th>
              <th style={{ ...thStyle, minWidth: 110 }}>Current Price</th>
              <th style={{ ...thStyle, minWidth: 120 }}>Short-Term Gain</th>
              <th style={{ ...thStyle, minWidth: 120 }}>Long-Term Gain</th>
              <th style={{ ...thStyle, minWidth: 110, display: 'table-cell' }} className="hidden-mobile">
                Amount to Sell
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding: Holding, idx: number) => {
              const key = holdingKey(holding);
              const isSelected = selectedKeys.has(key);

              return (
                <HoldingRow
                  key={`${key}-${idx}`}
                  holding={holding}
                  isSelected={isSelected}
                  onToggle={() => dispatch({ type: 'TOGGLE_HOLDING', payload: key })}
                />
              );
            })}
          </tbody>
        </table>
      </div>

      {/* View all / show less */}
      {holdings.length > DEFAULT_ROWS && (
        <div style={{
          padding: '14px 20px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'center',
        }}>
          <button
            onClick={() => setShowAll((v) => !v)}
            style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.2)',
              color: '#3b82f6',
              borderRadius: '99px',
              padding: '7px 20px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.15s ease',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(59,130,246,0.18)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(59,130,246,0.1)')}
          >
            {showAll
              ? 'Show less'
              : `View all ${holdings.length} assets`}
          </button>
        </div>
      )}
    </div>
  );
};

const HoldingRow: React.FC<{
  holding: Holding;
  isSelected: boolean;
  onToggle: () => void;
}> = ({ holding, isSelected, onToggle }) => {
  const tdStyle: React.CSSProperties = {
    padding: '12px 12px',
    fontSize: '13px',
    color: '#e8eaf0',
    borderBottom: '1px solid rgba(255,255,255,0.04)',
    verticalAlign: 'middle',
  };

  const rowStyle: React.CSSProperties = {
    background: isSelected ? 'rgba(59,130,246,0.06)' : 'transparent',
    cursor: 'pointer',
    transition: 'background 0.12s ease',
    outline: isSelected ? '1px solid rgba(59,130,246,0.15)' : 'none',
    outlineOffset: '-1px',
  };

  return (
    <tr
      style={rowStyle}
      onClick={onToggle}
      onMouseEnter={(e) => {
        if (!isSelected) (e.currentTarget as HTMLTableRowElement).style.background = 'rgba(255,255,255,0.02)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLTableRowElement).style.background = isSelected
          ? 'rgba(59,130,246,0.06)'
          : 'transparent';
      }}
    >
      {/* Checkbox */}
      <td style={{ ...tdStyle, padding: '12px 8px 12px 20px', width: 44 }}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          onClick={(e) => e.stopPropagation()}
        />
      </td>

      {/* Asset */}
      <td style={{ ...tdStyle, minWidth: 160 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CoinLogo src={holding.logo} coin={holding.coin} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: '13px', color: '#e8eaf0' }}>
              {holding.coin}
            </div>
            <div style={{
              fontSize: '11px',
              color: 'rgba(255,255,255,0.35)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              maxWidth: 130,
            }}>
              {holding.coinName}
            </div>
          </div>
        </div>
      </td>

      {/* Holdings / Avg Buy */}
      <td style={{ ...tdStyle, minWidth: 130 }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: '#e8eaf0' }}>
          {formatHolding(holding.totalHolding)}
        </div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '2px' }}>
          ₹{formatSmall(holding.averageBuyPrice)}
        </div>
      </td>

      {/* Current Price */}
      <td style={{ ...tdStyle, minWidth: 110 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px' }}>
          ₹{formatSmall(holding.currentPrice)}
        </span>
      </td>

      {/* Short-Term Gain */}
      <td style={{ ...tdStyle, minWidth: 120 }}>
        <GainChip value={holding.stcg.gain} />
        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '3px', fontFamily: "'Space Mono', monospace" }}>
          {formatHolding(holding.stcg.balance)} {holding.coin}
        </div>
      </td>

      {/* Long-Term Gain */}
      <td style={{ ...tdStyle, minWidth: 120 }}>
        {holding.ltcg.balance > 0 || holding.ltcg.gain !== 0 ? (
          <>
            <GainChip value={holding.ltcg.gain} />
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '3px', fontFamily: "'Space Mono', monospace" }}>
              {formatHolding(holding.ltcg.balance)} {holding.coin}
            </div>
          </>
        ) : (
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>—</span>
        )}
      </td>

      {/* Amount to Sell */}
      <td style={{ ...tdStyle, minWidth: 110 }} className="hidden-mobile">
        {isSelected ? (
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '12px',
            color: '#3b82f6',
            fontWeight: 600,
          }}>
            {formatHolding(holding.totalHolding)}
          </span>
        ) : (
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>—</span>
        )}
      </td>
    </tr>
  );
};
