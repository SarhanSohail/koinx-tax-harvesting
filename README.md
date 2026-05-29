# KoinX — Tax Loss Harvesting

A production-ready Tax Loss Harvesting web application for KoinX, a crypto tax platform. The app lets users visualize their crypto holdings' capital gains, select assets to include in a tax-loss harvesting strategy, and instantly see how their tax liability changes in real time.

## Tech Stack

- **React 18** — UI rendering
- **Vite** — blazing-fast dev server & bundler
- **TypeScript** (strict mode) — type safety throughout
- **Tailwind CSS v3** — utility-first styling
- **React Context + useReducer** — global state management (no external lib)
- **Google Fonts** — DM Sans (body) + Space Mono (numbers)

## Getting Started

```bash
git clone <repo-url>
cd koinx-tax-harvesting
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## How Mock APIs Work

Both data sources are simulated in `src/api/mockApi.ts` using plain Promise-based async functions with a random 500–800ms delay (setTimeout), simulating real network latency. No actual HTTP requests are made — data is hardcoded. The delay ensures the skeleton loader is always visible during development.

## Key Assumptions

1. **Holding key** is `${coin}-${coinName}` to handle duplicate tickers (e.g. two USDC entries).
2. **After-harvesting** adds selected holdings' gains on top of existing capital gains (realizing them now).
3. **Savings banner** only shows when preRealisedGain > afterRealisedGain (positive tax saving).
4. **Sort order** — by `|stcg.gain| + |ltcg.gain|` descending so most impactful assets appear first.
5. **Number formatting** — Indian numbering (₹1,00,000). Values ≥ 1Cr show as "₹X.XXCr", ≥ 1L as "₹X.XXL".

## Folder Structure

```
src/
├── api/
│   └── mockApi.ts
├── components/
│   ├── GainsCard.tsx
│   ├── HoldingsTable.tsx
│   ├── SavingsBanner.tsx
│   ├── GainChip.tsx
│   └── Loader.tsx
├── context/
│   └── HarvestContext.tsx
├── hooks/
│   ├── useCapitalGains.ts
│   └── useHoldings.ts
├── utils/
│   ├── formatters.ts
│   └── gainCalculator.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Screenshots

> Add screenshots here

## Deployed Link

> Add deployed link here
