/**
 * core/Assets.ts
 * Registers and generates textures for symbols and UI. Uses Pixi Graphics
 * so the project works out-of-the-box without external art files.
 */

import { Assets, Graphics, Texture } from 'pixi.js';
import { Colors } from '@/styles/colors';
import { App } from './App';

export type SymbolId = 'A' | 'B' | 'C' | 'D' | 'E' | 'WILD' | 'STAR';

/**
 * Prepares the Assets system. In a real game you would register image/audio
 * URLs here. We generate textures at runtime for simplicity.
 */
export async function prepareAssets() {
  // Pixi v8 Assets supports packs; here we only ensure base init.
  await Assets.init({ manifest: { bundles: [] } });
}

/** Create a rounded rectangle texture of a given color and size. */
export function makeRoundedRectTexture(width: number, height: number, color: number, radius = 16): Texture {
  const g = new Graphics()
    .roundRect(0, 0, width, height, radius)
    .fill(color)
    .stroke({ color: Colors.panelBorder, width: 2, alignment: 0 });
  // In Pixi v8, generateTexture is available on the renderer.
  const tex = App.app.renderer.generateTexture(g);
  g.destroy();
  return tex;
}

/** Create a simple symbol texture by drawing a colored shape. */
export function makeSymbolTexture(size: number, color: number, shape: 'circle' | 'diamond' | 'square'): Texture {
  const pad = 6;
  const g = new Graphics();
  switch (shape) {
    case 'circle':
      g.circle(size / 2, size / 2, size / 2 - pad);
      break;
    case 'diamond':
      g.moveTo(size / 2, pad)
        .lineTo(size - pad, size / 2)
        .lineTo(size / 2, size - pad)
        .lineTo(pad, size / 2)
        .closePath();
      break;
    default:
      g.roundRect(pad, pad, size - pad * 2, size - pad * 2, 8);
  }
  g.fill(color).stroke({ color: 0xffffff, width: 2, alpha: 0.15, alignment: 0 });
  const tex = App.app.renderer.generateTexture(g);
  g.destroy();
  return tex;
}

/** Registry of textures for symbols, created on demand and cached. */
const symbolCache = new Map<SymbolId, Texture>();

export function getSymbolTexture(id: SymbolId, size = 96): Texture {
  if (symbolCache.has(id)) return symbolCache.get(id)!;
  // Assign colors and shapes per symbol id for variety.
  const data: Record<SymbolId, { color: number; shape: 'circle' | 'diamond' | 'square' }> = {
    A: { color: 0x6acbff, shape: 'square' },
    B: { color: 0xffc857, shape: 'diamond' },
    C: { color: 0xb084f5, shape: 'circle' },
    D: { color: 0x57d8ff, shape: 'diamond' },
    E: { color: 0x89e089, shape: 'square' },
    WILD: { color: 0xff5c93, shape: 'circle' },
    STAR: { color: 0xffe066, shape: 'diamond' },
  };
  const { color, shape } = data[id];
  const tex = makeSymbolTexture(size, color, shape);
  symbolCache.set(id, tex);
  return tex;
}
