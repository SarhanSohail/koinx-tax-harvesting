import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Cards skeleton */}
      <div className="flex gap-4 mb-8 flex-col md:flex-row">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex-1 rounded-2xl p-6 animate-pulse"
            style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', minHeight: 280 }}
          >
            <div className="h-3 w-24 rounded mb-6" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((j) => (
                <div key={j} className="flex justify-between items-center">
                  <div className="h-3 rounded" style={{ width: `${40 + j * 8}%`, background: 'rgba(255,255,255,0.06)' }} />
                  <div className="h-3 w-20 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
                </div>
              ))}
              <div className="mt-6 h-10 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#12141f', border: '1px solid rgba(255,255,255,0.07)' }}>
        {/* Header */}
        <div
          className="flex items-center gap-4 px-4 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.03)' }}
        >
          {[16, 120, 100, 80, 100, 100, 100].map((w, i) => (
            <div
              key={i}
              className="h-3 rounded animate-pulse flex-shrink-0"
              style={{ width: w, background: 'rgba(255,255,255,0.08)' }}
            />
          ))}
        </div>
        {/* Rows */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-4 py-4 animate-pulse"
            style={{
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              animationDelay: `${i * 60}ms`,
            }}
          >
            <div className="w-4 h-4 rounded" style={{ background: 'rgba(255,255,255,0.07)', flexShrink: 0 }} />
            <div className="flex items-center gap-2" style={{ width: 120, flexShrink: 0 }}>
              <div className="w-7 h-7 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }} />
              <div>
                <div className="h-3 w-12 rounded mb-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <div className="h-2 w-20 rounded" style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
            </div>
            {[80, 80, 90, 90, 80].map((w, j) => (
              <div key={j} className="flex-shrink-0" style={{ width: w }}>
                <div className="h-3 rounded mb-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <div className="h-2 w-3/4 rounded" style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
