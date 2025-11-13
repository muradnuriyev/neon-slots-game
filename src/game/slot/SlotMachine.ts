/**
 * game/slot/SlotMachine.ts
 * Multi-reel slot machine widget with spin control and win evaluation.
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Reel } from './Reel';
import { evaluateWins } from './Paytable';
import { Colors } from '@/styles/colors';

export type SlotConfig = {
  cols: number; // number of reels
  rows: number; // visible rows
  cellSize: number; // symbol display size
  reelSymbols: string[][]; // available symbol sequences per reel
  payouts: Record<string, Record<number, number>>; // symbol -> count -> multiplier
  spinSpeed: number; // px/sec
  spinDistance: number; // px per reel spin (should be multiple of cellSize)
};

export type SpinResult = {
  matrix: string[][]; // rows x cols of resulting symbols
  wins: ReturnType<typeof evaluateWins>;
  totalMultiplier: number; // sum of payouts (not multiplied by bet)
};

export class SlotMachine extends Container {
  private reels: Reel[] = [];
  private maskRect = new Graphics();
  private config: SlotConfig;

  constructor(config: SlotConfig) {
    super();
    this.config = config;

    // Draw a clipping mask for the visible area
    const w = config.cols * config.cellSize;
    const h = config.rows * config.cellSize;
    this.maskRect.roundRect(0, 0, w, h, 12).fill(0x000000);
    this.addChild(this.maskRect);
    this.mask = this.maskRect;

    // Create reels side by side
    for (let c = 0; c < config.cols; c++) {
      const reel = new Reel(config.cellSize, config.rows);
      reel.position.set(c * config.cellSize, 0);
      reel.setSymbols(config.reelSymbols[c]);
      this.reels.push(reel);
      this.addChild(reel);
    }

    // Border
    const border = new Graphics()
      .roundRect(-4, -4, w + 8, h + 8, 14)
      .stroke({ color: Colors.panelBorder, width: 3, alignment: 0 });
    this.addChild(border);
  }

  /** Update all reels. */
  update(dt: number) {
    for (const r of this.reels) r.update(dt);
  }

  /**
   * Perform a spin: animate each reel, then compute and return results.
   * This does not compute actual randomness; instead, reels spin by a fixed distance
   * and we sample the symbols based on final offsets.
   */
  async spin(): Promise<SpinResult> {
    // Stagger reels for a classic feel
    const { spinDistance, spinSpeed } = this.config;
    for (let i = 0; i < this.reels.length; i++) {
      const r = this.reels[i];
      // Stagger by adding extra distance, but snap to whole-cell distance to end aligned
      const extra = i * (this.config.cellSize * 1.2);
      let total = spinDistance + extra;
      const remainder = total % this.config.cellSize;
      if (remainder !== 0) total += this.config.cellSize - remainder;
      r.spin(total, spinSpeed);
    }

    // Wait until last reel stops; we poll spinRemaining via a small promise loop
    await new Promise<void>((resolve) => {
      const check = () => {
        const moving = (this.reels as any).some((reel: Reel) => (reel as any).spinRemaining > 0);
        if (moving) requestAnimationFrame(check);
        else resolve();
      };
      requestAnimationFrame(check);
    });

    const matrix = this.sampleMatrix();
    const wins = evaluateWins(matrix, this.config.payouts);
    const totalMultiplier = wins.reduce((sum, w) => sum + w.payout, 0);
    return { matrix, wins, totalMultiplier };
  }

  /** Read the currently visible matrix of symbols from reels. */
  private sampleMatrix(): string[][] {
    const rows = this.config.rows;
    const cols = this.config.cols;
    const cell = this.config.cellSize;
    const out: string[][] = new Array(rows).fill(0).map(() => new Array(cols).fill(''));
    for (let c = 0; c < cols; c++) {
      const reel = this.reels[c] as any;
      const symbols: string[] = (reel as any).symbols || [];
      const off: number = (reel as any).offset || 0;
      const startIndex = Math.floor(off / cell);
      for (let r = 0; r < rows; r++) {
        const idx = (startIndex + r) % symbols.length;
        out[r][c] = symbols[(idx + symbols.length) % symbols.length];
      }
    }
    return out;
  }
}
