import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AppState, Action } from '../types';
import { sortHoldingsByImpact, holdingKey } from '../utils/gainCalculator';

const initialState: AppState = {
  capitalGains: null,
  holdings: [],
  selectedKeys: new Set(),
  loading: true,
  error: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_CAPITAL_GAINS':
      return { ...state, capitalGains: action.payload, error: null };
    case 'SET_HOLDINGS': {
      const sorted = sortHoldingsByImpact(action.payload);
      return { ...state, holdings: sorted };
    }
    case 'TOGGLE_HOLDING': {
      const next = new Set(state.selectedKeys);
      if (next.has(action.payload)) next.delete(action.payload);
      else next.add(action.payload);
      return { ...state, selectedKeys: next };
    }
    case 'SELECT_ALL':
      return { ...state, selectedKeys: new Set(state.holdings.map(holdingKey)) };
    case 'DESELECT_ALL':
      return { ...state, selectedKeys: new Set() };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

interface HarvestContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

import React from 'react';

const HarvestContext = createContext<HarvestContextValue | null>(null);

export function HarvestProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <HarvestContext.Provider value={{ state, dispatch }}>
      {children}
    </HarvestContext.Provider>
  );
}

export function useHarvest(): HarvestContextValue {
  const ctx = useContext(HarvestContext);
  if (!ctx) throw new Error('useHarvest must be used within HarvestProvider');
  return ctx;
}
