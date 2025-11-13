/**
 * scenes/LevelSelectScene.ts
 * Displays a list of levels with character cards and allows selection.
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Scene } from '@/core/Scene';
import { Levels, makeReels, payoutsMap } from '@/data/levels';
import { Colors } from '@/styles/colors';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { Store } from '@/core/Store';
import { GameScene } from './GameScene';
import { MainMenuScene } from './MainMenuScene';

export class LevelSelectScene extends Scene {
  onEnter(): void {
    const title = new Text('Select Level', { fill: Colors.text, fontSize: 42, fontWeight: '800' });
    title.position.set(40, 24);
    this.addChild(title);

    let y = 90;
    Levels.forEach((lvl, i) => {
      const card = new Graphics()
        .roundRect(40, y, window.innerWidth - 80, 120, 16)
        .fill(Colors.surface)
        .stroke({ color: Colors.panelBorder, width: 2 });
      this.addChild(card);

      const avatar = new Graphics().roundRect(0, 0, 96, 96, 16).fill(lvl.character.color);
      avatar.position.set(60, y + 12);
      this.addChild(avatar);

      const name = new Text(`${lvl.title} – ${lvl.character.name}`, { fill: Colors.text, fontSize: 24, fontWeight: '800' });
      name.position.set(180, y + 18);
      this.addChild(name);

      const quote = new Text(
        `“${lvl.character.quote}”  Start: ${lvl.startingCredits}  Target: ${lvl.targetCredits}`,
        { fill: Colors.textDim, fontSize: 16 }
      );
      quote.position.set(180, y + 56);
      this.addChild(quote);

      const playBtn = new Button({ label: 'Play', width: 140, onClick: () => this.select(i) });
      playBtn.position.set(window.innerWidth - 40 - 140 - 16, y + 36);
      this.addChild(playBtn);

      y += 140;
    });

    const back = new Button({ label: 'Back', width: 140, onClick: () => SceneManager.set(new MainMenuScene()) });
    back.position.set(40, window.innerHeight - 64);
    this.addChild(back);
  }

  private select(index: number) {
    Store.update((s) => {
      s.selectedLevelIndex = index;
      const lvl = Levels[index];
      s.credits = lvl.startingCredits;
      s.bet = Math.max(lvl.minBet, Math.min(lvl.maxBet, s.bet));
    });
    SceneManager.set(new GameScene());
  }
}
