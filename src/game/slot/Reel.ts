/**
 * game/slot/Reel.ts
 * A single slot reel that holds a sequence of symbols and animates spinning.
 */

import { Container } from 'pixi.js';
import { createSymbolView } from './Symbol';

export class Reel extends Container {
  /** Size of each symbol cell. */
  readonly cellSize: number;
  /** Number of visible rows. */
  readonly rows: number;
  /** Internal list of symbol ids that make up the reel. */
  private symbols: string[] = [];
  /** Container holding visible symbol views. */
  private viewport = new Container();
  /** Current scrolling offset (pixels). */
  private offset = 0;
  /** Spin state: remaining distance in pixels and speed in px/sec. */
  private spinRemaining = 0;
  private spinSpeed = 0;

  constructor(cellSize: number, rows: number) {
    super();
    this.cellSize = cellSize;
    this.rows = rows;
    this.addChild(this.viewport);
  }

  /** Populate the reel with a sequence of symbols (string ids). */
  setSymbols(symbols: string[]) {
    this.symbols = symbols;
    this.redraw();
  }

  /** Create visible symbol views for the current offset. */
  private redraw() {
    this.viewport.removeChildren();
    for (let r = -1; r < this.rows + 1; r++) {
      const index = this.wrapIndex(Math.floor(this.offset / this.cellSize) + r);
      const id = this.symbols[index];
      const view = createSymbolView(id as any, this.cellSize - 8);
      view.position.set(4, r * this.cellSize + 4 - (this.offset % this.cellSize));
      this.viewport.addChild(view);
    }
  }

  /** Wrap index into the reel symbols. */
  private wrapIndex(i: number): number {
    const n = this.symbols.length;
    return ((i % n) + n) % n;
  }

  /** Start spinning the reel for a given distance and speed. */
  spin(distance: number, speedPxPerSec: number) {
    this.spinRemaining = distance;
    this.spinSpeed = speedPxPerSec;
  }

  /** Called every frame by parent to animate while spinning. */
  update(dt: number) {
    if (this.spinRemaining > 0) {
      const move = Math.min(this.spinRemaining, this.spinSpeed * dt);
      this.offset += move;
      this.spinRemaining -= move;
      this.redraw();
      // If finished (or numerically close), snap to the nearest cell to ensure alignment.
      if (this.spinRemaining <= 0.0001) {
        this.spinRemaining = 0;
        const cells = Math.round(this.offset / this.cellSize);
        this.offset = cells * this.cellSize;
        this.redraw();
      }
    }
  }

  /** Force the reel to show a particular symbol combination at the top. */
  forceTo(symbolsTopToBottom: string[]) {
    // Find a spot in the reel that matches the desired sequence; simple approach:
    const target = symbolsTopToBottom.join(',');
    for (let i = 0; i < this.symbols.length; i++) {
      const seq = [] as string[];
      for (let r = 0; r < this.rows; r++) seq.push(this.symbols[this.wrapIndex(i + r)]);
      if (seq.join(',') === target) {
        this.offset = i * this.cellSize;
        this.redraw();
        return true;
      }
    }
    return false;
  }
}
