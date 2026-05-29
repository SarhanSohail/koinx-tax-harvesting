import { useEffect, useCallback } from 'react';
import { fetchHoldings } from '../api/mockApi';
import { useHarvest } from '../context/HarvestContext';

export function useHoldings() {
  const { dispatch } = useHarvest();

  const load = useCallback(async () => {
    try {
      const data = await fetchHoldings();
      dispatch({ type: 'SET_HOLDINGS', payload: data });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load holdings.' });
    }
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  return { retry: load };
}
