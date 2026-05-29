import { useEffect, useRef } from 'react';
import { HarvestProvider, useHarvest } from './context/HarvestContext';
import { useCapitalGains } from './hooks/useCapitalGains';
import { useHoldings } from './hooks/useHoldings';
import { GainsCard } from './components/GainsCard';
import { HoldingsTable } from './components/HoldingsTable';
import { SavingsBanner } from './components/SavingsBanner';
import { Loader } from './components/Loader';
import { computeAfterHarvesting, computeSavings } from './utils/gainCalculator';

function AppContent() {
  const { state, dispatch } = useHarvest();
  const { capitalGains, holdings, selectedKeys, loading, error } = state;
  const { retry: retryGains } = useCapitalGains();
  const { retry: retryHoldings } = useHoldings();
  const loadedRef = useRef(false);

  useEffect(() => {
    if (capitalGains && holdings.length > 0 && !loadedRef.current) {
      loadedRef.current = true;
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [capitalGains, holdings, dispatch]);

  const handleRetry = () => {
    loadedRef.current = false;
    dispatch({ type: 'SET_LOADING', payload: true });
    retryGains();
    retryHoldings();
  };

  const postGains = capitalGains
    ? computeAfterHarvesting(capitalGains, holdings, selectedKeys)
    : null;

  const savings = capitalGains && postGains ? computeSavings(capitalGains, postGains) : 0;

  return (
    <div style={{ minHeight: '100vh', background: '#0d0f14', padding: '24px 16px', fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
        <header style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>KoinX</span>
            <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px' }}>/</span>
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>Tax Loss Harvesting</span>
          </div>
          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 600, color: '#e8eaf0', letterSpacing: '-0.01em' }}>
            Tax Loss Harvesting
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'rgba(255,255,255,0.45)', maxWidth: '560px', lineHeight: 1.5 }}>
            Tax-loss harvesting is a strategy of selling assets at a loss to offset capital gains and reduce your overall tax liability.
          </p>
        </header>

        {error && (
          <div style={{ background: 'rgba(255,69,58,0.1)', border: '1px solid rgba(255,69,58,0.2)', borderRadius: '14px', padding: '20px 24px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <p style={{ margin: 0, fontWeight: 600, color: '#ff453a', fontSize: '14px' }}>Failed to load data</p>
              <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>{error}</p>
            </div>
            <button onClick={handleRetry} style={{ background: 'rgba(255,69,58,0.15)', border: '1px solid rgba(255,69,58,0.3)', color: '#ff453a', borderRadius: '10px', padding: '8px 18px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, fontFamily: 'inherit', flexShrink: 0 }}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          capitalGains && postGains && (
            <div className="animate-fadeIn">
              <SavingsBanner savings={savings} show={savings > 0} />
              <div className="gains-cards" style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <GainsCard title="Capital Gains" gains={capitalGains} variant="pre" />
                <GainsCard title="Capital Gains" gains={postGains} variant="post" />
              </div>
              <HoldingsTable />
            </div>
          )
        )}
      </div>
      <style>{`
        @media (max-width: 767px) {
          .gains-cards { flex-direction: column !important; }
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function App() {
  return (
    <HarvestProvider>
      <AppContent />
    </HarvestProvider>
  );
}

export default App;
