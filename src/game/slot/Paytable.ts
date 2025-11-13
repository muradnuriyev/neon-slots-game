/**
 * game/slot/Paytable.ts
 * Defines paylines and win evaluation given a 2D matrix of symbol ids.
 */

export type Matrix = string[][]; // rows x cols -> symbol ids

/**
 * A payline is a list of row indices — one per column — telling which cell is
 * part of the line. We assume a 3-row (rows=3) layout by default.
 */
export type Payline = number[]; // length = number of columns

/** Ten simple paylines for a 5x3 slot: straight and zig-zags. */
export function defaultPaylines(cols: number): Payline[] {
  const middle = new Array(cols).fill(1);
  const top = new Array(cols).fill(0);
  const bottom = new Array(cols).fill(2);
  const zig1 = [0, 1, 2, 1, 0];
  const zig2 = [2, 1, 0, 1, 2];
  const v1 = [0, 0, 1, 2, 2];
  const v2 = [2, 2, 1, 0, 0];
  const w1 = [1, 0, 1, 2, 1];
  const w2 = [1, 2, 1, 0, 1];
  const lines = [middle, top, bottom, zig1, zig2, v1, v2, w1, w2, [0, 1, 1, 1, 2]];
  // If cols != 5, scale patterns by repeating ends.
  if (cols === 5) return lines;
  const scale = (pattern: number[]): number[] => {
    const out: number[] = [];
    for (let c = 0; c < cols; c++) {
      const t = (c * (pattern.length - 1)) / (cols - 1);
      const i = Math.floor(t);
      const frac = t - i;
      const r = Math.round(
        (pattern[i] ?? pattern[pattern.length - 1]) * (1 - frac) + (pattern[i + 1] ?? pattern[pattern.length - 1]) * frac
      );
      out.push(r);
    }
    return out;
  };
  return lines.map(scale);
}

/** Result of evaluating wins for a single spin. */
export type Win = {
  line: number; // payline index
  matches: number; // matched columns from left
  symbol: string; // symbol id
  payout: number; // payout multiplier
};

/**
 * Evaluate wins using left-to-right matching on each payline.
 * - Wilds (symbol id 'WILD') substitute for any symbol but do not pay alone.
 */
export function evaluateWins(matrix: Matrix, payouts: Record<string, Record<number, number>>): Win[] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const lines = defaultPaylines(cols);
  const wins: Win[] = [];
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    let base: string | null = null;
    let count = 0;
    for (let c = 0; c < cols; c++) {
      const r = line[c];
      const sym = matrix[r][c];
      if (c === 0) {
        base = sym === 'WILD' ? null : sym; // if wild start, base unknown until first non-wild
        count = 1;
      } else {
        // Determine match with base or set base if still unknown and current not wild.
        if (base == null && sym !== 'WILD') base = sym;
        const isMatch = sym === base || sym === 'WILD';
        if (!isMatch) break;
        count++;
      }
    }
    // Compute payout: require base resolved and count >= 3.
    if (base && count >= 3) {
      const table = payouts[base] || {};
      const payout = table[count] || 0;
      if (payout > 0) wins.push({ line: li, matches: count, symbol: base, payout });
    }
  }
  return wins;
}

