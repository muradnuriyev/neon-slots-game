/**
 * scenes/MainMenuScene.ts
 * Main menu with game title and navigation to Play, Levels, Settings, Credits.
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { LevelSelectScene } from './LevelSelectScene';
import { SettingsScene } from './SettingsScene';
import { CreditsScene } from './CreditsScene';
import { GameScene } from './GameScene';
import { Store } from '@/core/Store';

export class MainMenuScene extends Scene {
  onEnter(): void {
    const title = new Text('Neon Slots', {
      fill: Colors.primary,
      fontFamily: 'Arial, sans-serif',
      fontSize: 72,
      fontWeight: '900',
      dropShadow: { color: 0x000000, distance: 2, blur: 6, alpha: 0.6, angle: 45 },
    });
    title.anchor.set(0.5);
    title.position.set(window.innerWidth / 2, window.innerHeight / 2 - 160);
    this.addChild(title);

    const buttons = new Container();
    this.addChild(buttons);
    const spacing = 16;
    const items: Array<{ label: string; onClick: () => void }> = [
      {
        label: 'Play',
        onClick: () => SceneManager.set(new GameScene()),
      },
      {
        label: 'Levels',
        onClick: () => SceneManager.set(new LevelSelectScene()),
      },
      {
        label: 'Settings',
        onClick: () => SceneManager.set(new SettingsScene()),
      },
      {
        label: 'Credits',
        onClick: () => SceneManager.set(new CreditsScene()),
      },
    ];
    items.forEach((it, i) => {
      const b = new Button({ label: it.label, onClick: it.onClick });
      b.position.set(window.innerWidth / 2 - b.width / 2, window.innerHeight / 2 - 40 + i * (48 + spacing));
      buttons.addChild(b);
    });

    // Footer hint
    const hint = new Text('Reach the target credits to win!', { fill: Colors.textDim, fontSize: 16 });
    hint.anchor.set(0.5);
    hint.position.set(window.innerWidth / 2, window.innerHeight - 36);
    this.addChild(hint);
  }
}
