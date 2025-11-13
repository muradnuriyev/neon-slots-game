/**
 * game/slot/Symbol.ts
 * Symbol types and a factory for creating symbol sprites.
 */

import { Container, Sprite, Text } from 'pixi.js';
import { getSymbolTexture, SymbolId } from '@/core/Assets';

export type SymbolDef = {
  id: SymbolId;
  weight: number; // selection weight in reel population
  payout: Record<number, number>; // matches -> payout multiplier (e.g., 3: 5x, 4: 20x, 5: 100x)
};

/** Create a visual for a symbol id. */
export function createSymbolView(id: SymbolId, size = 96): Container {
  const c = new Container();
  const sprite = new Sprite(getSymbolTexture(id, size));
  c.addChild(sprite);
  // Optional text overlay for readability
  const label = new Text(id, { fill: 0x000000, fontSize: 20, fontWeight: '800' });
  label.anchor.set(0.5);
  label.position.set(size / 2, size / 2);
  c.addChild(label);
  return c;
}
