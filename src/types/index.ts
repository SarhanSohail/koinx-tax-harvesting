export interface GainEntry {
  balance: number;
  gain: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: GainEntry;
  ltcg: GainEntry;
}

export interface CapitalGainsBucket {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: CapitalGainsBucket;
  ltcg: CapitalGainsBucket;
}

export interface AppState {
  capitalGains: CapitalGains | null;
  holdings: Holding[];
  selectedKeys: Set<string>;
  loading: boolean;
  error: string | null;
}

export type Action =
  | { type: 'SET_CAPITAL_GAINS'; payload: CapitalGains }
  | { type: 'SET_HOLDINGS'; payload: Holding[] }
  | { type: 'TOGGLE_HOLDING'; payload: string }
  | { type: 'SELECT_ALL' }
  | { type: 'DESELECT_ALL' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string };
