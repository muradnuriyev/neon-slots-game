/**
 * data/levels.ts
 * Level definitions: machine layout, volatility, goals, and character flavor.
 */

import { SymbolId } from '@/core/Assets';

export type Character = {
  name: string;
  color: number;
  quote: string;
};

export type Level = {
  id: string;
  title: string;
  character: Character;
  startingCredits: number;
  targetCredits: number; // reach this to win
  minBet: number;
  maxBet: number;
  config: {
    cols: number;
    rows: number;
    cellSize: number;
    spinSpeed: number;
    spinDistance: number;
  };
  /** Symbol weights and payouts; used to generate reel strips. */
  symbols: Array<{
    id: SymbolId;
    weight: number; // probability weight when generating reel strips
    payout: Record<number, number>; // matches count -> multiplier
  }>;
};

/**
 * Utility to generate a reel strip given symbol weights. More weight -> more frequent.
 */
export function generateReelStrip(weights: Array<{ id: SymbolId; weight: number }>, length = 48): string[] {
  const total = weights.reduce((s, w) => s + w.weight, 0);
  const out: string[] = [];
  for (let i = 0; i < length; i++) {
    const pick = Math.random() * total;
    let sum = 0;
    for (const w of weights) {
      sum += w.weight;
      if (pick <= sum) {
        out.push(w.id);
        break;
      }
    }
  }
  return out;
}

/**
 * Create payout lookup map for evaluateWins.
 */
export function payoutsMap(symbols: Level['symbols']): Record<string, Record<number, number>> {
  const m: Record<string, Record<number, number>> = {};
  for (const s of symbols) m[s.id] = s.payout;
  return m;
}

/**
 * Create default 5 reels using symbol weights.
 */
export function makeReels(symbols: Level['symbols'], cols: number): string[][] {
  return new Array(cols).fill(0).map(() => generateReelStrip(symbols.map((s) => ({ id: s.id, weight: s.weight }))));
}

export const Levels: Level[] = [
  {
    id: 'lvl-1',
    title: 'Neon Novice',
    character: { name: 'Nova', color: 0x6acbff, quote: 'Let’s light it up!' },
    startingCredits: 1000,
    targetCredits: 1500,
    minBet: 5,
    maxBet: 50,
    config: { cols: 5, rows: 3, cellSize: 120, spinSpeed: 1600, spinDistance: 120 * 12 },
    symbols: [
      { id: 'A', weight: 18, payout: { 3: 2, 4: 6, 5: 20 } },
      { id: 'B', weight: 16, payout: { 3: 3, 4: 8, 5: 25 } },
      { id: 'C', weight: 14, payout: { 3: 4, 4: 10, 5: 30 } },
      { id: 'D', weight: 12, payout: { 3: 5, 4: 12, 5: 40 } },
      { id: 'E', weight: 10, payout: { 3: 6, 4: 15, 5: 50 } },
      { id: 'WILD', weight: 6, payout: {} },
      { id: 'STAR', weight: 4, payout: { 3: 10, 4: 30, 5: 100 } },
    ],
  },
  {
    id: 'lvl-2',
    title: 'Mirage Maverick',
    character: { name: 'Vee', color: 0xffc857, quote: 'Odds bend to style.' },
    startingCredits: 1200,
    targetCredits: 2200,
    minBet: 10,
    maxBet: 100,
    config: { cols: 5, rows: 3, cellSize: 120, spinSpeed: 1800, spinDistance: 120 * 14 },
    symbols: [
      { id: 'A', weight: 16, payout: { 3: 3, 4: 8, 5: 25 } },
      { id: 'B', weight: 14, payout: { 3: 4, 4: 10, 5: 30 } },
      { id: 'C', weight: 12, payout: { 3: 5, 4: 12, 5: 35 } },
      { id: 'D', weight: 10, payout: { 3: 6, 4: 15, 5: 45 } },
      { id: 'E', weight: 8, payout: { 3: 8, 4: 18, 5: 55 } },
      { id: 'WILD', weight: 6, payout: {} },
      { id: 'STAR', weight: 6, payout: { 3: 12, 4: 36, 5: 120 } },
    ],
  },
  {
    id: 'lvl-3',
    title: 'Cosmo Conqueror',
    character: { name: 'Orion', color: 0xb084f5, quote: 'Always aim for the stars.' },
    startingCredits: 1500,
    targetCredits: 3000,
    minBet: 15,
    maxBet: 150,
    config: { cols: 5, rows: 3, cellSize: 120, spinSpeed: 2000, spinDistance: 120 * 16 },
    symbols: [
      { id: 'A', weight: 14, payout: { 3: 3, 4: 8, 5: 30 } },
      { id: 'B', weight: 12, payout: { 3: 4, 4: 10, 5: 35 } },
      { id: 'C', weight: 10, payout: { 3: 6, 4: 14, 5: 45 } },
      { id: 'D', weight: 8, payout: { 3: 8, 4: 18, 5: 60 } },
      { id: 'E', weight: 6, payout: { 3: 10, 4: 20, 5: 75 } },
      { id: 'WILD', weight: 7, payout: {} },
      { id: 'STAR', weight: 5, payout: { 3: 15, 4: 45, 5: 150 } },
    ],
  },
];

