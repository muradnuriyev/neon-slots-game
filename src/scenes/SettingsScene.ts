/**
 * scenes/SettingsScene.ts
 * Toggle SFX and adjust spin speed. Reserved hooks for music volume.
 */

import { Scene } from '@/core/Scene';
import { Toggle } from '@/ui/Toggle';
import { Slider } from '@/ui/Slider';
import { Colors } from '@/styles/colors';
import { Text } from 'pixi.js';
import { Store } from '@/core/Store';
import { Button } from '@/ui/Button';
import { SceneManager } from '@/core/SceneManager';
import { MainMenuScene } from './MainMenuScene';
import { Audio } from '@/core/Audio';

export class SettingsScene extends Scene {
  onEnter(): void {
    const title = new Text('Settings', { fill: Colors.text, fontSize: 42, fontWeight: '800' });
    title.position.set(40, 24);
    this.addChild(title);

    const s = Store.get().settings;

    const sfx = new Toggle('SFX', s.sfx, (v) => {
      Store.update((st) => (st.settings.sfx = v));
      Audio.setEnabled(v);
      if (v) Audio.beep(880, 0.05, 'square');
    });
    sfx.position.set(40, 100);
    this.addChild(sfx);

    const speed = new Slider('Spin Speed', s.spinSpeed, (v) => {
      Store.update((st) => (st.settings.spinSpeed = Number(v.toFixed(2))));
    });
    speed.position.set(40, 160);
    this.addChild(speed);

    const back = new Button({ label: 'Back', width: 140, onClick: () => SceneManager.set(new MainMenuScene()) });
    back.position.set(40, window.innerHeight - 64);
    this.addChild(back);
  }
}
