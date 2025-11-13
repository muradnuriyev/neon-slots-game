/**
 * ui/Label.ts
 * Convenience wrapper for creating styled text labels.
 */

import { Text } from 'pixi.js';
import { Colors } from '@/styles/colors';

export function makeLabel(text: string, fontSize = 20, color = Colors.text): Text {
  const label = new Text(text, {
    fill: color,
    fontFamily: 'Arial, sans-serif',
    fontSize,
    fontWeight: '600',
    dropShadow: {
      color: 0x000000,
      blur: 2,
      distance: 1,
      alpha: 0.5,
      angle: 45,
    },
  });
  label.resolution = 2;
  return label;
}
