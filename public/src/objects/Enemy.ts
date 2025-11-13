import { Sprite, Texture } from 'pixi.js';

export class Enemy extends Sprite {
  speed = 120; // px/sec downward

  constructor() {
    super({ texture: Texture.from('pixel') });
    this.anchor.set(0.5);
    this.tint = 0xff6b6b;
    this.width = 28;
    this.height = 28;
  }

  reset(width: number): void {
    this.x = 32 + Math.random() * (width - 64);
    this.y = -32;
  }

  update(dt: number): void {
    this.y += this.speed * (dt / 60);
  }
}

