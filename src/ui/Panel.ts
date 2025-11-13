/**
 * ui/Panel.ts
 * A rounded rectangle panel for grouping UI elements.
 */

import { Graphics } from 'pixi.js';
import { Colors, Sizes } from '@/styles/colors';

export function makePanel(width: number, height: number): Graphics {
  const g = new Graphics()
    .roundRect(0, 0, width, height, Sizes.radius)
    .fill(Colors.surface)
    // Draw stroke aligned inside to avoid any outer-corner artifacts.
    .stroke({ color: Colors.panelBorder, width: 2, alignment: 0 });
  return g;
}
