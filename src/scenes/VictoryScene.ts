/**
 * scenes/VictoryScene.ts
 * Display victory summary and next actions.
 */

import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Text } from 'pixi.js';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { MainMenuScene } from './MainMenuScene';
import { LevelSelectScene } from './LevelSelectScene';

export class VictoryScene extends Scene {
  private message: string;
  constructor(message = 'You reached the target!') {
    super();
    this.message = message;
  }

  onEnter(): void {
    const title = new Text('Victory!', { fill: Colors.success, fontSize: 64, fontWeight: '900' });
    title.anchor.set(0.5);
    title.position.set(window.innerWidth / 2, window.innerHeight / 2 - 140);
    this.addChild(title);

    const msg = new Text(this.message, { fill: Colors.text, fontSize: 24 });
    msg.anchor.set(0.5);
    msg.position.set(window.innerWidth / 2, window.innerHeight / 2 - 80);
    this.addChild(msg);

    const next = new Button({ label: 'Level Select', onClick: () => SceneManager.set(new LevelSelectScene()) });
    next.position.set(window.innerWidth / 2 - 110, window.innerHeight / 2);
    this.addChild(next);

    const menu = new Button({ label: 'Main Menu', onClick: () => SceneManager.set(new MainMenuScene()) });
    menu.position.set(window.innerWidth / 2 - 110, window.innerHeight / 2 + 64);
    this.addChild(menu);
  }
}
