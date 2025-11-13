/**
 * scenes/CreditsScene.ts
 * Simple credits screen.
 */

import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Text } from 'pixi.js';
import { Button } from '@/ui/Button';

export class CreditsScene extends Scene {
  onEnter(): void {
    const title = new Text('Credits', { fill: Colors.text, fontSize: 42, fontWeight: '800' });
    title.position.set(40, 24);
    this.addChild(title);

    const body = new Text(
      'Neon Slots\n\nCode & Design: You + Codex CLI\nEngine: Pixi.js 8\nBuild: Vite + TypeScript\nArt: Procedural (Pixi Graphics)\nAudio: WebAudio beeps',
      { fill: Colors.textDim, fontSize: 18, lineHeight: 28 }
    );
    body.position.set(40, 100);
    this.addChild(body);

    const back = new Button({ label: 'Back', width: 140, onClick: () => history.back() });
    back.position.set(40, window.innerHeight - 64);
    this.addChild(back);
  }
}
