import { useEffect, useCallback } from 'react';
import { fetchCapitalGains } from '../api/mockApi';
import { useHarvest } from '../context/HarvestContext';

export function useCapitalGains() {
  const { dispatch } = useHarvest();

  const load = useCallback(async () => {
    try {
      const data = await fetchCapitalGains();
      dispatch({ type: 'SET_CAPITAL_GAINS', payload: data.capitalGains });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load capital gains.' });
    }
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  return { retry: load };
}
