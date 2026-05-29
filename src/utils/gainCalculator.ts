import type { CapitalGains, Holding } from '../types';

export function computeAfterHarvesting(
  base: CapitalGains,
  holdings: Holding[],
  selectedKeys: Set<string>
): CapitalGains {
  let stcgProfits = base.stcg.profits;
  let stcgLosses = base.stcg.losses;
  let ltcgProfits = base.ltcg.profits;
  let ltcgLosses = base.ltcg.losses;

  for (const h of holdings) {
    const key = `${h.coin}-${h.coinName}`;
    if (!selectedKeys.has(key)) continue;

    if (h.stcg.gain > 0) {
      stcgProfits += h.stcg.gain;
    } else if (h.stcg.gain < 0) {
      stcgLosses += Math.abs(h.stcg.gain);
    }

    if (h.ltcg.gain > 0) {
      ltcgProfits += h.ltcg.gain;
    } else if (h.ltcg.gain < 0) {
      ltcgLosses += Math.abs(h.ltcg.gain);
    }
  }

  return {
    stcg: { profits: stcgProfits, losses: stcgLosses },
    ltcg: { profits: ltcgProfits, losses: ltcgLosses },
  };
}

export function netGain(gains: CapitalGains): {
  netST: number;
  netLT: number;
  realised: number;
} {
  const netST = gains.stcg.profits - gains.stcg.losses;
  const netLT = gains.ltcg.profits - gains.ltcg.losses;
  return { netST, netLT, realised: netST + netLT };
}

export function computeSavings(pre: CapitalGains, post: CapitalGains): number {
  const preR = netGain(pre).realised;
  const postR = netGain(post).realised;
  return preR - postR;
}

export function sortHoldingsByImpact(holdings: Holding[]): Holding[] {
  return [...holdings].sort((a, b) => {
    const absA = Math.abs(a.stcg.gain) + Math.abs(a.ltcg.gain);
    const absB = Math.abs(b.stcg.gain) + Math.abs(b.ltcg.gain);
    return absB - absA;
  });
}

export function holdingKey(h: Holding): string {
  return `${h.coin}-${h.coinName}`;
}
