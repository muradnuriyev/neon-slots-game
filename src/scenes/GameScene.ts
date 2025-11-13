/**
 * scenes/GameScene.ts
 * The main gameplay scene hosting the slot machine, HUD, and character.
 */

import { Scene } from '@/core/Scene';
import { Colors } from '@/styles/colors';
import { Container, Graphics, Text } from 'pixi.js';
import { Store } from '@/core/Store';
import { Levels, makeReels, payoutsMap } from '@/data/levels';
import { SlotMachine } from '@/game/slot/SlotMachine';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { VictoryScene } from './VictoryScene';
import { DefeatScene } from './DefeatScene';
import { Audio } from '@/core/Audio';
import { MainMenuScene } from './MainMenuScene';

export class GameScene extends Scene {
  private hud = new Container();
  private slot!: SlotMachine;
  private spinning = false;
  private characterCard!: Graphics;
  private characterName!: Text;
  private goalLabel!: Text;
  private creditsLabel!: Text;
  private betLabel!: Text;
  private winLabel!: Text;
  private pauseOverlay?: Container;

  onEnter(): void {
    // Get current level config and state.
    const state = Store.get();
    const level = Levels[state.selectedLevelIndex];
    // Update audio based on settings
    Audio.setEnabled(state.settings.sfx);

    // Character card on the left
    this.characterCard = new Graphics()
      .roundRect(32, 32, 220, 140, 16)
      .fill(level.character.color)
      .stroke({ color: Colors.panelBorder, width: 3 });
    this.addChild(this.characterCard);
    this.characterName = new Text(`${level.character.name}`, { fill: Colors.text, fontSize: 24, fontWeight: '900' });
    this.characterName.position.set(48, 44);
    this.addChild(this.characterName);
    const charQuote = new Text(`“${level.character.quote}”`, { fill: Colors.text, fontSize: 16 });
    charQuote.position.set(48, 80);
    this.addChild(charQuote);

    // HUD values
    this.goalLabel = new Text(`Goal: ${level.targetCredits}`, { fill: Colors.textDim, fontSize: 16 });
    this.goalLabel.position.set(48, 122);
    this.addChild(this.goalLabel);

    // Build slot machine
    const reels = makeReels(level.symbols, level.config.cols);
    const payouts = payoutsMap(level.symbols);
    this.slot = new SlotMachine({
      cols: level.config.cols,
      rows: level.config.rows,
      cellSize: level.config.cellSize,
      reelSymbols: reels,
      payouts,
      spinSpeed: level.config.spinSpeed * Store.get().settings.spinSpeed,
      spinDistance: level.config.spinDistance,
    });
    this.slot.position.set((window.innerWidth - level.config.cols * level.config.cellSize) / 2, 220);
    this.addChild(this.slot);

    // HUD panel (single container with labels + controls neatly arranged)
    this.addChild(this.hud);
    const margin = 24;
    const hudHeight = 84;
    const hudWidth = window.innerWidth - margin * 2;
    const hudBg = new Graphics()
      .roundRect(0, 0, hudWidth, hudHeight, 12)
      .fill(Colors.surface)
      .stroke({ color: Colors.panelBorder, width: 2, alignment: 0 });
    this.hud.addChild(hudBg);
    this.hud.position.set(margin, window.innerHeight - margin - hudHeight);

    // Left side: navigation
    const menuBtn = new Button({ label: 'Menu', width: 110, onClick: () => SceneManager.set(new MainMenuScene()) });
    menuBtn.position.set(12, hudHeight / 2 - 24);
    this.hud.addChild(menuBtn);
    const pauseBtn = new Button({ label: 'Pause', width: 110, onClick: () => this.togglePause(true) });
    pauseBtn.position.set(12 + 110 + 10, hudHeight / 2 - 24);
    this.hud.addChild(pauseBtn);

    // Center: info labels
    this.creditsLabel = new Text(`Credits: ${Store.get().credits}`, {
      fill: Colors.text,
      fontSize: 20,
      fontWeight: '700',
    });
    this.creditsLabel.anchor.set(0.5);
    this.creditsLabel.position.set(hudWidth / 2 - 120, hudHeight / 2);
    this.hud.addChild(this.creditsLabel);

    this.betLabel = new Text(`Bet: ${Store.get().bet}`, { fill: Colors.text, fontSize: 20, fontWeight: '700' });
    this.betLabel.anchor.set(0.5);
    this.betLabel.position.set(hudWidth / 2 + 10, hudHeight / 2);
    this.hud.addChild(this.betLabel);

    this.winLabel = new Text(`Win: 0`, { fill: Colors.success, fontSize: 20, fontWeight: '700' });
    this.winLabel.anchor.set(0.5);
    this.winLabel.position.set(hudWidth / 2 + 150, hudHeight / 2);
    this.hud.addChild(this.winLabel);

    // Right: betting and spin controls
    const rightX = hudWidth - 12;
    const spinBtn = new Button({ label: 'Spin', width: 120, onClick: () => this.spin() });
    spinBtn.position.set(rightX - 120, hudHeight / 2 - 24);
    this.hud.addChild(spinBtn);
    const betMinus = new Button({ label: '- Bet', width: 100, onClick: () => this.changeBet(-5) });
    betMinus.position.set(rightX - 120 - 10 - 100, hudHeight / 2 - 24);
    this.hud.addChild(betMinus);
    const betPlus = new Button({ label: '+ Bet', width: 100, onClick: () => this.changeBet(5) });
    betPlus.position.set(rightX - 120 - 10 - 100 - 10 - 100, hudHeight / 2 - 24);
    this.hud.addChild(betPlus);
  }

  /** Adjust the bet within level bounds. */
  private changeBet(delta: number) {
    const lvl = Levels[Store.get().selectedLevelIndex];
    Store.update((s) => {
      s.bet = Math.max(lvl.minBet, Math.min(lvl.maxBet, s.bet + delta));
    });
    this.betLabel.text = `Bet: ${Store.get().bet}`;
    Audio.beep(700, 0.05, 'square');
  }

  /** Handle a spin: deduct bet, animate reels, compute wins, update credits, handle victory/defeat. */
  private async spin() {
    if (this.spinning) return;
    const state = Store.get();
    const lvl = Levels[state.selectedLevelIndex];
    if (state.credits < state.bet) {
      Audio.beep(200, 0.1, 'sine');
      return; // not enough credits
    }
    // Deduct bet upfront
    Store.update((s) => (s.credits -= s.bet));
    this.refreshHUD();
    this.spinning = true;
    Audio.beep(440, 0.08, 'sawtooth');
    const result = await this.slot.spin();
    // Compute payout
    const win = result.totalMultiplier * state.bet;
    this.winLabel.text = `Win: ${win}`;
    if (win > 0) Audio.beep(880, 0.12, 'triangle');
    Store.update((s) => (s.credits += win));
    this.refreshHUD();
    this.spinning = false;

    // Check victory/defeat
    const credits = Store.get().credits;
    if (credits >= lvl.targetCredits) {
      SceneManager.set(new VictoryScene(`Won ${win} credits. Balance: ${credits}`));
      return;
    }
    if (credits < lvl.minBet) {
      SceneManager.set(new DefeatScene(`Final balance ${credits}. Minimum bet is ${lvl.minBet}.`));
      return;
    }
  }

  private refreshHUD() {
    this.creditsLabel.text = `Credits: ${Store.get().credits}`;
    this.betLabel.text = `Bet: ${Store.get().bet}`;
  }

  update(dt: number): void {
    if (this.pauseOverlay) return; // frozen while paused
    this.slot?.update(dt);
  }

  /** Show/hide a simple pause overlay. */
  private togglePause(show: boolean) {
    if (show) {
      if (this.pauseOverlay) return;
      const overlay = new Container();
      const bg = new Graphics();
      bg.rect(0, 0, window.innerWidth, window.innerHeight).fill(0x000000);
      bg.alpha = 0.5;
      overlay.addChild(bg);
      const txt = new Text('Paused — click to resume', { fill: Colors.text, fontSize: 28, fontWeight: '900' });
      txt.anchor.set(0.5);
      txt.position.set(window.innerWidth / 2, window.innerHeight / 2);
      overlay.addChild(txt);
      overlay.eventMode = 'static';
      overlay.cursor = 'pointer';
      overlay.on('pointertap', () => this.togglePause(false));
      this.addChild(overlay);
      this.pauseOverlay = overlay;
    } else {
      if (!this.pauseOverlay) return;
      this.removeChild(this.pauseOverlay);
      this.pauseOverlay.destroy({ children: true });
      this.pauseOverlay = undefined;
    }
  }
}
