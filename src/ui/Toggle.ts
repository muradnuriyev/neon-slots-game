/**
 * ui/Toggle.ts
 * Simple on/off toggle switch.
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Colors } from '@/styles/colors';

export class Toggle extends Container {
  private track: Graphics;
  private knob: Graphics;
  private _value = false;

  constructor(label: string, initial = false, onChange?: (value: boolean) => void) {
    super();
    this._value = initial;
    this.track = new Graphics();
    this.knob = new Graphics();
    this.eventMode = 'static';
    this.cursor = 'pointer';

    const text = new Text(label, {
      fill: Colors.text,
      fontSize: 18,
      fontFamily: 'Arial, sans-serif',
      fontWeight: '600',
    });
    text.position.set(0, 0);
    this.addChild(text);

    this.track.position.set(0, 28);
    this.knob.position.set(0, 28);
    this.addChild(this.track, this.knob);

    const redraw = () => {
      this.track.clear().roundRect(0, 0, 64, 28, 14).fill(0x263042);
      const x = this._value ? 64 - 14 - 6 : 6;
      this.knob.clear().circle(14 + x - 6, 14, 12).fill(this._value ? Colors.success : Colors.danger);
    };

    redraw();
    this.on('pointertap', () => {
      this._value = !this._value;
      redraw();
      onChange?.(this._value);
    });
  }

  get value() {
    return this._value;
  }

  set value(v: boolean) {
    this._value = v;
  }
}
