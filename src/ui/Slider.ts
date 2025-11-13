/**
 * ui/Slider.ts
 * A simple horizontal slider for numeric values (0..1 by default).
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Colors } from '@/styles/colors';

export class Slider extends Container {
  private track: Graphics;
  private fill: Graphics;
  private handle: Graphics;
  private titleText: Text;
  private _value = 0.5;

  constructor(label: string, initial = 0.5, onChange?: (value: number) => void) {
    super();
    this._value = initial;
    this.eventMode = 'static';
    this.cursor = 'pointer';

    this.titleText = new Text(`${label}: ${(this._value * 100) | 0}%`, {
      fill: Colors.text,
      fontSize: 18,
      fontFamily: 'Arial, sans-serif',
      fontWeight: '600',
    });
    this.addChild(this.titleText);

    this.track = new Graphics();
    this.fill = new Graphics();
    this.handle = new Graphics();
    this.track.position.set(0, 28);
    this.fill.position.set(0, 28);
    this.handle.position.set(0, 28);
    this.addChild(this.track, this.fill, this.handle);

    const width = 220;
    const height = 8;
    const redraw = () => {
      this.track.clear().roundRect(0, 0, width, height, 4).fill(0x303b52);
      this.fill.clear().roundRect(0, 0, this._value * width, height, 4).fill(Colors.primary);
      const x = this._value * width;
      this.handle.clear().circle(x, height / 2, 10).fill(Colors.secondary);
      this.titleText.text = `${label}: ${(this._value * 100) | 0}%`;
    };

    let dragging = false;
    const setFromX = (x: number) => {
      this._value = Math.max(0, Math.min(1, x / width));
      redraw();
      onChange?.(this._value);
    };

    this.on('pointerdown', (e) => {
      dragging = true;
      const local = this.toLocal(e.global);
      setFromX(local.x);
    });
    this.on('pointermove', (e) => {
      if (!dragging) return;
      const local = this.toLocal(e.global);
      setFromX(local.x);
    });
    this.on('pointerup', () => (dragging = false));
    this.on('pointerupoutside', () => (dragging = false));

    redraw();
  }

  get value() {
    return this._value;
  }

  set value(v: number) {
    this._value = Math.max(0, Math.min(1, v));
  }
}
