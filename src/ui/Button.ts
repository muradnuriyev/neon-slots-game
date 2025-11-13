/**
 * ui/Button.ts
 * Accessible button component with hover and press states.
 */

import { Container, Graphics, Text } from 'pixi.js';
import { Colors, Sizes } from '@/styles/colors';
import { Audio } from '@/core/Audio';

export type ButtonOptions = {
  label: string;
  width?: number;
  height?: number;
  onClick?: () => void;
};

export class Button extends Container {
  private bg: Graphics;
  private txt: Text;
  private w: number;
  private h: number;

  constructor(opts: ButtonOptions) {
    super();
    this.w = opts.width ?? 220;
    this.h = opts.height ?? Sizes.buttonHeight;

    // Background rectangle with rounded corners.
    this.bg = new Graphics();
    this.addChild(this.bg);

    // Label text
    this.txt = new Text(opts.label, {
      fill: Colors.buttonText,
      fontFamily: 'Arial, sans-serif',
      fontSize: 20,
      fontWeight: '700',
    });
    this.txt.anchor.set(0.5);
    this.txt.position.set(this.w / 2, this.h / 2);
    this.addChild(this.txt);

    // Interactive behavior
    this.eventMode = 'static';
    this.cursor = 'pointer';
    this.on('pointerover', () => this.draw('hover'));
    this.on('pointerout', () => this.draw('idle'));
    this.on('pointerdown', () => {
      this.draw('active');
      Audio.beep(600, 0.05, 'square');
    });
    this.on('pointerup', () => {
      this.draw('hover');
      opts.onClick?.();
    });

    this.draw('idle');
  }

  /** Redraw background based on state. */
  private draw(state: 'idle' | 'hover' | 'active') {
    const color =
      state === 'idle' ? Colors.buttonIdle : state === 'hover' ? Colors.buttonHover : Colors.buttonActive;
    this.bg.clear();
    this.bg
      .roundRect(0, 0, this.w, this.h, Sizes.radius)
      .fill(color)
      .stroke({ color: Colors.panelBorder, width: 2, alignment: 0 });
  }
}
