/**
 * scenes/PauseScene.ts
 * A simple modal-like overlay to pause the game.
 */

import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Graphics, Text } from 'pixi.js';

export class PauseScene extends Scene {
  onEnter(): void {
    const overlay = new Graphics();
    overlay.rect(0, 0, window.innerWidth, window.innerHeight).fill(0x000000);
    overlay.alpha = 0.5;
    this.addChild(overlay);

    const txt = new Text('Paused', { fill: Colors.text, fontSize: 48, fontWeight: '900' });
    txt.anchor.set(0.5);
    txt.position.set(window.innerWidth / 2, window.innerHeight / 2);
    this.addChild(txt);
  }
}
