/**
 * scenes/DefeatScene.ts
 * Display defeat summary and retry actions.
 */

import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Text } from 'pixi.js';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { MainMenuScene } from './MainMenuScene';
import { GameScene } from './GameScene';

export class DefeatScene extends Scene {
  private message: string;
  constructor(message = 'You ran out of credits!') {
    super();
    this.message = message;
  }

  onEnter(): void {
    const title = new Text('Defeat', { fill: Colors.danger, fontSize: 64, fontWeight: '900' });
    title.anchor.set(0.5);
    title.position.set(window.innerWidth / 2, window.innerHeight / 2 - 140);
    this.addChild(title);

    const msg = new Text(this.message, { fill: Colors.text, fontSize: 24 });
    msg.anchor.set(0.5);
    msg.position.set(window.innerWidth / 2, window.innerHeight / 2 - 80);
    this.addChild(msg);

    const retry = new Button({ label: 'Retry Level', onClick: () => SceneManager.set(new GameScene()) });
    retry.position.set(window.innerWidth / 2 - 110, window.innerHeight / 2);
    this.addChild(retry);

    const menu = new Button({ label: 'Main Menu', onClick: () => SceneManager.set(new MainMenuScene()) });
    menu.position.set(window.innerWidth / 2 - 110, window.innerHeight / 2 + 64);
    this.addChild(menu);
  }
}
